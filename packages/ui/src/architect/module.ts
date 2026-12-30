import path from "node:path";

import { children, walk, type Node, type Parse } from "../parser.ts";

export interface Imported {
  source: string;
  /** "default", "*" or the name in the other file. */
  name: string;
  isType: boolean;
}

/** One file with everything that is needed to take a piece out of it. */
export interface Module {
  file: string;
  code: string;
  body: Node[];
  imports: Map<string, Imported>;
  /** Names declared at the top of the file, and the statements they are in. */
  declared: Map<string, Node>;
}

export type Files = Map<string, string>;

export const linesOf = (code: string, node: { start: number; end: number }): number => code.slice(node.start, node.end).split("\n").length;

/** The names a pattern creates: x, { a, b: c }, [d, ...e]. */
export function patternNames(pattern: Node | null | undefined): string[] {
  if (!pattern) return [];
  if (pattern.type === "Identifier") return [pattern.name];
  if (pattern.type === "AssignmentPattern") return patternNames(pattern.left);
  if (pattern.type === "RestElement") return patternNames(pattern.argument);
  if (pattern.type === "Property") return patternNames(pattern.value);
  return ((pattern.properties ?? pattern.elements ?? []) as (Node | null)[]).flatMap(patternNames);
}

export function readModule(file: string, code: string, parse: Parse): Module | undefined {
  const program = parse(file, code);
  if (!program) return undefined;
  const imports: Module["imports"] = new Map();
  const declared: Module["declared"] = new Map();
  for (const statement of program.body as Node[]) {
    if (statement.type === "ImportDeclaration") {
      for (const item of statement.specifiers as Node[]) {
        const name = item.type === "ImportDefaultSpecifier" ? "default" : item.type === "ImportNamespaceSpecifier" ? "*" : (item.imported.name ?? item.imported.value);
        imports.set(item.local.name, {
          source: statement.source.value,
          name,
          isType: statement.importKind === "type" || item.importKind === "type",
        });
      }
      continue;
    }
    const declaration = (/^Export(?:Named|Default)/.test(statement.type) ? statement.declaration : statement) as Node | null;
    if (declaration?.type === "VariableDeclaration") {
      for (const item of declaration.declarations as Node[]) for (const name of patternNames(item.id)) declared.set(name, statement);
    } else if (declaration?.id?.name) declared.set(declaration.id.name, statement);
  }
  return { file, code, body: program.body, imports, declared };
}

/** Names a function, a block or a loop creates for the code inside it. */
function scopeOf(node: Node): string[] {
  const declared = (statements: (Node | null)[]) =>
    statements.flatMap((item) => {
      if (item?.type === "VariableDeclaration") return (item.declarations as Node[]).flatMap(({ id }) => patternNames(id));
      return /^(?:Function|Class)Declaration$/.test(item?.type ?? "") ? patternNames(item?.id) : [];
    });
  if (node.type === "BlockStatement") return declared(node.body);
  if (node.type === "SwitchStatement") return declared((node.cases as Node[]).flatMap((item) => item.consequent as Node[]));
  if (/^For/.test(node.type)) return declared([node.init ?? node.left ?? null]);
  if (node.type === "CatchClause") return patternNames(node.param);
  const isFunction = /^(?:Arrow)?Function(?:Expression|Declaration)$/.test(node.type);
  return isFunction ? [...(node.params as Node[]).flatMap(patternNames), ...(node.type === "FunctionExpression" ? patternNames(node.id) : [])] : [];
}

/** Names the code takes from outside: variables, components and types. "Except" are pieces to skip. */
export function usedNames(nodes: Node[], except: { start: number; end: number }[] = []): Set<string> {
  const names = new Set<string>();
  const visit = (node: Node, parent: Node | undefined, bound: Set<string>): void => {
    if (except.some((item) => node.start >= item.start && node.end <= item.end)) return;
    const { type } = node;
    const isName = type === "Identifier" || (type === "JSXIdentifier" && (parent?.type !== "JSXAttribute" || parent.name !== node));
    if (isName && !bound.has(node.name)) names.add(node.name);
    const created = scopeOf(node);
    const inside = created.length > 0 ? new Set([...bound, ...created]) : bound;
    for (const child of children(node)) {
      // The b in a.b and the key in { b: 1 } are not names of variables.
      const isKey =
        (type === "MemberExpression" && child === node.property && !node.computed) ||
        (type === "JSXMemberExpression" && child === node.property) ||
        (/^(?:Property|PropertyDefinition|MethodDefinition|TSPropertySignature|TSMethodSignature)$/.test(type) &&
          child === node.key && !node.computed && !node.shorthand) ||
        (type === "TSQualifiedName" && child === node.right);
      if (!isKey) visit(child, node, inside);
    }
  };
  for (const node of nodes) visit(node, undefined, new Set());
  return names;
}

/** Names created by the function anywhere except inside the given piece. */
export function localNames(owner: Node, except: { start: number; end: number }): Set<string> {
  const names = new Set<string>();
  const add = (node: Node | null) => {
    if (node && !(node.start >= except.start && node.end <= except.end)) for (const name of patternNames(node)) names.add(name);
  };
  walk(owner, (node) => {
    if (node.type === "VariableDeclarator") add(node.id);
    if (node.type === "CatchClause") add(node.param);
    if (/Function/.test(node.type) && Array.isArray(node.params)) {
      for (const param of node.params as Node[]) add(param.type === "TSParameterProperty" ? param.parameter : param);
      if (node !== owner) add(node.id);
    }
    if (node.type === "TSTypeParameter") add(typeof node.name === "string" ? ({ ...node, type: "Identifier" } as Node) : node.name);
  });
  return names;
}

export interface Component {
  name: string;
  /** The function itself. */
  fn: Node;
  statement: Node;
  isExported: boolean;
}

export function componentsOf(module: Module): Component[] {
  return module.body.flatMap((statement) => {
    const isExported = statement.type.startsWith("Export");
    const declaration = (isExported ? statement.declaration : statement) as Node | null;
    let found: [name: string | undefined, fn: Node | undefined] = [undefined, undefined];
    if (declaration?.type === "FunctionDeclaration") found = [declaration.id?.name, declaration];
    else if (declaration?.type === "VariableDeclaration" && declaration.declarations.length === 1) {
      const [{ id, init }] = declaration.declarations;
      if (/^(?:ArrowFunction|Function)Expression$/.test(init?.type)) found = [id.name, init];
    }
    const [name, fn] = found;
    if (!name || !fn || !/^[A-Z]/.test(name) || !hasJsx(fn)) return [];
    return [{ name, fn, statement, isExported }];
  });
}

export function hasJsx(node: Node): boolean {
  let found = false;
  walk(node, (item) => {
    if (item.type === "JSXElement" || item.type === "JSXFragment") found = true;
    return !found;
  });
  return found;
}

/** The comment right above a statement goes with it. */
export function withComment(code: string, start: number): number {
  const above = /(?:^|\n)((?:[ \t]*(?:\/\/[^\n]*|\/\*(?:(?!\*\/)[^])*\*\/)[ \t]*\n)+)$/.exec(code.slice(0, start));
  return above ? start - (above[1]?.length ?? 0) : start;
}

const posix = (file: string) => file.split(path.sep).join("/");

/** Rewrites "./button" so that it means the same file from another folder. */
export function rebase(source: string, from: string, to: string): string {
  if (!source.startsWith(".")) return source;
  return relativePath(to, posix(path.posix.join(path.posix.dirname(from), source)));
}

export function relativePath(from: string, target: string): string {
  const result = path.posix.relative(path.posix.dirname(from), target);
  return result.startsWith(".") ? result : `./${result}`;
}

/** Import lines for the names, written for the file "to". */
export function importLines(module: Module, names: Iterable<string>, to: string): string[] {
  const groups = new Map<string, { source: string; isType: boolean; main: string[]; named: string[] }>();
  for (const local of names) {
    const item = module.imports.get(local);
    if (!item) continue;
    const source = rebase(item.source, module.file, to);
    const isSpace = item.name === "*";
    const key = `${source}|${item.isType}|${isSpace ? local : ""}`;
    const group = groups.get(key) ?? { source, isType: item.isType, main: [], named: [] };
    if (isSpace) group.main.push(`* as ${local}`);
    else if (item.name === "default") group.main.push(local);
    else group.named.push(item.name === local ? local : `${item.name} as ${local}`);
    groups.set(key, group);
  }
  return [...groups.values()].flatMap(({ source, isType, main, named }) => {
    const start = `import ${isType ? "type " : ""}`;
    const list = named.length > 0 ? `{ ${named.sort().join(", ")} }` : "";
    // "import type A, { B }" is not allowed.
    const parts = isType && main.length > 0 && list ? [main.join(", "), list] : [[...main, list].filter(Boolean).join(", ")];
    return parts.map((part) => `${start}${part} from "${source}";`);
  });
}

/** Removes from the file the imports that only the moved code used. */
export function dropUnusedImports(file: string, code: string, moved: Set<string>, parse: Parse): string {
  const module = readModule(file, code, parse);
  if (!module) return code;
  const used = usedNames(module.body.filter((item) => item.type !== "ImportDeclaration"));
  let result = code;
  for (const statement of module.body.filter((item) => item.type === "ImportDeclaration").reverse()) {
    const locals = (statement.specifiers as Node[]).map((item) => item.local.name as string);
    const kept = locals.filter((name) => used.has(name) || !moved.has(name));
    if (kept.length === locals.length) continue;
    const end = code[statement.end] === "\n" && kept.length === 0 ? statement.end + 1 : statement.end;
    result = result.slice(0, statement.start) + importLines(module, kept, file).join("\n") + result.slice(end);
  }
  return result;
}

/** Puts an import after the last one, or at the top under "use client". */
export function addImport(module: Module, code: string, line: string): string {
  const last = module.body.filter((item) => item.type === "ImportDeclaration" || item.directive !== undefined).at(-1);
  if (!last) return `${line}\n\n${code}`;
  return `${code.slice(0, last.end)}\n${line}${code.slice(last.end)}`;
}

/** Text that keeps its line breaks and spaces: they must not be shifted. */
export function hasLongText(code: string, node: Node): boolean {
  let found = false;
  walk(node, (item) => {
    if (/^(?:TemplateLiteral|Literal)$/.test(item.type) && linesOf(code, item) > 1) found = true;
    return !found;
  });
  return found;
}

/** Moves code to another depth: "pad" is how far from the edge it stands now. */
export function reindent(code: string, node: Node, pad: string): string {
  const text = code.slice(node.start, node.end);
  if (hasLongText(code, node)) return text;
  const line = code.slice(code.lastIndexOf("\n", node.start - 1) + 1, node.start);
  const old = /^[ \t]*/.exec(line)?.[0] ?? "";
  return text.replace(/\n([ \t]*)(?=(\S?))/g, (_, space: string, sign: string) =>
    sign ? `\n${pad}${space.startsWith(old) ? space.slice(old.length) : space}` : "\n",
  );
}
