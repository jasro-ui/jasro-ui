import path from "node:path";

import { walk, type Node, type Parse } from "../parser.ts";
import {
  addImport, componentsOf, dropUnusedImports, hasJsx, hasLongText, importLines, linesOf, localNames, patternNames, readModule,
  rebase, reindent, relativePath, usedNames, withComment, type Component, type Files, type Module,
} from "./module.ts";

/** One improvement the user can take or leave. */
export interface Step {
  /** Stays the same while other steps change the files around it. */
  key: string;
  title: string;
  details: string[];
  /** New texts of files. Null: the file is removed. */
  apply(): Map<string, string | null>;
}

export interface Plan {
  steps: Step[];
  /** What a program cannot do safely, for a person or an AI. */
  notes: string[];
  /** Lines in every component, by the file and the name. */
  sizes: Map<string, number>;
}

interface Context {
  files: Files;
  modules: Module[];
  parse: Parse;
  /** "@/": "src/", from tsconfig.json. */
  aliases: [prefix: string, folder: string][];
  isKebab: boolean;
  /** Steps the user has chosen already, with the sizes components had then: they stay in the plan. */
  chosen: Chosen | undefined;
}

export interface Chosen {
  keys: Set<string>;
  sizes: Map<string, number>;
}

const BIG = 150;
const SECTION = 20;
const HOOK = 15;

const hash = (text: string) => {
  let value = 5381;
  for (let i = 0; i < text.length; i++) value = ((value * 33) ^ text.charCodeAt(i)) >>> 0;
  return value.toString(36);
};
const pascal = (text: string) =>
  text
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .split(/[^A-Za-z\d]+/)
    .filter(Boolean)
    .map((word) => (word[0] ?? "").toUpperCase() + word.slice(1).toLowerCase())
    .join("")
    .replace(/^\d+/, "");
const kebab = (name: string) => name.replace(/([a-z\d])([A-Z])/g, "$1-$2").toLowerCase();
const lines = (count: number) => `${count} lines`;

const cache = new Map<string, { code: string; module: Module | undefined }>();

export function makePlan(files: Files, parse: Parse, aliases: Context["aliases"], chosen?: Chosen): Plan {
  const modules = [...files].flatMap(([file, code]) => {
    // Most files stay the same between two plans.
    let known = cache.get(file);
    if (known?.code !== code) cache.set(file, (known = { code, module: readModule(file, code, parse) }));
    return known.module ?? [];
  });
  const names = [...files.keys()].map((file) => path.posix.basename(file)).filter((name) => name.endsWith("x"));
  const isKebab = names.filter((name) => /^[a-z]/.test(name)).length > names.length / 2;
  const context: Context = { files, modules, parse, aliases, isKebab, chosen };

  const parts = modules.flatMap((module) => [...splitSections(module, context), ...splitHooks(module, context), ...splitComponents(module, context)]);
  const steps = [...findRepeats(context), ...parts, ...findMoves(context)];
  const sizes = new Map(modules.flatMap((module) => componentsOf(module).map(({ name, fn }) => [`${module.file}:${name}`, linesOf(module.code, fn)] as const)));
  return { steps, notes: findNotes(context, steps), sizes };
}

/** A name nobody uses in the file yet, and a file that does not exist. */
function place(module: Module, context: Context, wanted: string, folder: "components" | "hooks") {
  const extension = folder === "hooks" ? ".ts" : ".tsx";
  const own = path.posix.dirname(module.file);
  const base = path.posix.basename(own) === folder ? own : path.posix.join(own, folder);
  for (let number = 1; ; number++) {
    const name = number === 1 ? wanted : `${wanted}${number}`;
    const file = path.posix.join(base, `${context.isKebab ? kebab(name) : name}${extension}`);
    const isTaken = module.imports.has(name) || module.declared.has(name) || [...context.files.keys()].some((other) => other.toLowerCase() === file.toLowerCase());
    if (!isTaken) return { name, file };
  }
}

/** Projects write imports with the extension or without it, never both ways. */
function specifier(module: Module, target: string): string {
  const own = [...module.imports.values()].map((item) => item.source).filter((source) => /^(?:\.|@\/|~\/)/.test(source));
  const hasExtension = own.some((source) => /\.[jt]sx?$/.test(source));
  const result = relativePath(module.file, target);
  return hasExtension ? result : result.replace(/\.[jt]sx?$/, "");
}

const directive = (module: Module) =>
  module.body.filter((item) => item.directive === "use client").map((item) => `${module.code.slice(item.start, item.end)}\n\n`).join("");

/**
 * Statements from the top of the file that have to move together with a piece: only it uses them.
 * Undefined: something it needs is used by the rest of the file too.
 */
function closure(module: Module, piece: Node, within: Node): Node[] | undefined {
  const moving = new Set<Node>();
  const queue = [piece];
  for (let node = queue.pop(); node; node = queue.pop()) {
    for (const name of usedNames([node])) {
      const statement = module.declared.get(name);
      if (!statement || moving.has(statement) || statement === within) {
        if (statement === within && statement !== piece) return undefined;
        continue;
      }
      if (statement.type.startsWith("Export")) return undefined;
      moving.add(statement);
      queue.push(statement);
    }
  }
  // Everyone else who needs them must move as well.
  const names = new Set([...module.declared].filter(([, statement]) => moving.has(statement)).map(([name]) => name));
  const others = usedNames(module.body.filter((item) => item.type !== "ImportDeclaration"), [piece, ...moving]);
  const isShared = [...names].some((name) => others.has(name));
  return isShared ? undefined : [...moving].sort((a, b) => a.start - b.start);
}

interface Extraction {
  module: Module;
  context: Context;
  file: string;
  /** The place in the old file and what stands there now. */
  piece: Node;
  instead: string;
  moving: Node[];
  /** The code of the new file under the imports, without the moved statements. */
  text: string;
  importing: string | undefined;
}

function extract({ module, context, file, piece, instead, moving, text, importing }: Extraction): Map<string, string | null> {
  const { code } = module;
  const used = usedNames([piece, ...moving]);
  const imports = importLines(module, used, file);
  const moved = moving.map((item) => code.slice(withComment(code, item.start), item.end));
  const head = imports.length > 0 ? `${imports.join("\n")}\n\n` : "";
  const created = `${directive(module)}${head}${[...moved, text].join("\n\n")}\n`;

  let rest = code;
  const cuts = [{ start: piece.start, end: piece.end, text: instead }, ...moving.map((item) => ({ start: withComment(code, item.start), end: item.end, text: "" }))];
  for (const cut of cuts.sort((a, b) => b.start - a.start)) {
    // An empty place leaves no hole of blank lines.
    const end = cut.text ? cut.end : cut.end + (/^\s*\n/.exec(rest.slice(cut.end))?.[0].length ?? 0);
    rest = rest.slice(0, cut.start) + cut.text + rest.slice(end);
  }
  rest = dropUnusedImports(module.file, rest, used, context.parse);
  const next = readModule(module.file, rest, context.parse);
  if (importing && next) rest = addImport(next, rest, `import { ${importing} } from "${specifier(module, file)}";`);
  return new Map([[file, created], [module.file, rest]]);
}

/** What to call a piece of a page: by the comment above it, its id, heading or tag. */
function sectionName(code: string, element: Node, owner: string): string {
  const comment = /\{\/\*\s*([^*]+?)\s*\*\/\}\s*$/.exec(code.slice(0, element.start))?.[1] ?? "";
  if (/^[A-Za-z][\w -]{1,30}$/.test(comment) && comment.split(/\s+/).length <= 3) return pascal(comment);
  const tag = element.openingElement as Node;
  const id = (tag.attributes as Node[]).find((item) => item.name?.name === "id")?.value?.value;
  if (typeof id === "string" && pascal(id)) return pascal(id);
  let heading = "";
  walk(element, (node) => {
    if (heading || node.type !== "JSXElement") return !heading;
    if (/^(?:h[1-3]|Heading)$/.test(node.openingElement.name.name)) {
      heading = (node.children as Node[]).filter((item) => item.type === "JSXText").map((item) => code.slice(item.start, item.end)).join(" ").trim();
    }
    return !heading;
  });
  if (/^[A-Za-z][\w ,.!?'-]*$/.test(heading) && heading.split(/\s+/).length <= 3) return pascal(heading.replaceAll("'", ""));
  const name = String(tag.name.name ?? "");
  return /^(?:header|footer|nav|aside)$/.test(name) ? `${owner}${pascal(name)}` : `${owner}Section`;
}

/** Big components: parts of the page that need nothing from the component. */
function splitSections(module: Module, context: Context): Step[] {
  const { code, file } = module;
  return componentsOf(module).flatMap(({ name: owner, fn, statement }) => {
    const size = Math.max(linesOf(code, fn), context.chosen?.sizes.get(`${file}:${owner}`) ?? 0);
    if (size < BIG) return [];
    const taken = new Set<string>();
    const steps: Step[] = [];
    walk(fn, (node, parent) => {
      if (node.type !== "JSXElement") return;
      const isRoot = !/^JSX(?:Element|Fragment)$/.test(parent?.type ?? "");
      const height = linesOf(code, node);
      const keyOf = (name: string) => `section:${file}:${owner}:${name}`;
      const isChosen = context.chosen?.keys.has(keyOf(sectionName(code, node, owner))) ?? false;
      if (height < SECTION && !isChosen) return context.chosen ? undefined : false;
      // Almost the whole component: moving it would only move the problem.
      if (isRoot || height > size * 0.8) return;
      const locals = localNames(fn, node);
      if ([...usedNames([node])].some((name) => locals.has(name))) return;
      const moving = closure(module, node, statement);
      if (!moving) return;

      let wanted = sectionName(code, node, owner);
      while (taken.has(wanted)) wanted += "Part";
      taken.add(wanted);
      const target = place(module, context, wanted, "components");
      const extra = moving.length > 0 ? [`with ${[...module.declared].filter(([, item]) => moving.includes(item)).map(([name]) => name).join(", ")}, which only it uses`] : [];
      steps.push({
        key: keyOf(wanted),
        title: `Take ${target.name} out of ${owner} (${lines(height)} of ${size})`,
        details: [`${file} → ${target.file}`, ...extra],
        apply: () =>
          extract({
            module, context, file: target.file, piece: node, moving, importing: target.name,
            instead: `<${target.name} />`,
            text: `export function ${target.name}() {\n  return (\n    ${reindent(code, node, "    ")}\n  );\n}`,
          }),
      });
      return false;
    });
    return steps;
  });
}

/** State and effects at the start of a component: they go to a hook together. */
function splitHooks(module: Module, context: Context): Step[] {
  const { code, file } = module;
  return componentsOf(module).flatMap(({ name: owner, fn, statement }): Step[] => {
    if (fn.body.type !== "BlockStatement") return [];
    const body = fn.body.body as Node[];
    const outer = new Set((fn.params as Node[]).flatMap(patternNames));
    walk(fn, (node) => {
      if (node.type === "TSTypeParameter") outer.add(typeof node.name === "string" ? node.name : node.name.name);
      return node === fn || !/Function/.test(node.type);
    });

    let count = 0;
    const isHook = (node: Node | null) => node?.type === "CallExpression" && /^use[A-Z]/.test(node.callee.name ?? node.callee.property?.name ?? "");
    let hooks = 0;
    for (const item of body) {
      const isFine =
        (item.type === "VariableDeclaration" && item.kind === "const") ||
        item.type === "FunctionDeclaration" ||
        (item.type === "ExpressionStatement" && isHook(item.expression));
      if (!isFine || hasJsx(item) || [...usedNames([item])].some((name) => outer.has(name))) break;
      if (isHook(item.expression ?? null) || (item.declarations as Node[] | undefined)?.some(({ init }) => isHook(init))) hooks++;
      count++;
    }
    const [first, last] = [body[0], body[count - 1]];
    const rest = body.slice(count);
    if (!first || !last || hooks < 2 || rest.length === 0) return [];
    const piece = { type: "BlockStatement", start: first.start, end: last.end, body: body.slice(0, count) } as Node;
    const height = linesOf(code, piece);
    // A function declared below is visible above, so it may be needed here.
    const below = new Set(rest.flatMap((item) => (item.type === "FunctionDeclaration" ? [item.id.name as string] : [])));
    const moving = closure(module, piece, statement);
    if (height < HOOK || !moving || [...usedNames([piece])].some((name) => below.has(name))) return [];

    const created = piece.body.flatMap((item: Node) => (item.type === "FunctionDeclaration" ? [item.id.name] : ((item.declarations ?? []) as Node[]).flatMap(({ id }) => patternNames(id))));
    const later = usedNames(rest);
    const returned = created.filter((name: string) => later.has(name));
    const target = place(module, context, `use${owner}`, "hooks");
    const call = returned.length > 0 ? `const { ${returned.join(", ")} } = ${target.name}();` : `${target.name}();`;
    const result = returned.length > 0 ? `\n\n  return { ${returned.join(", ")} };` : "";
    return [
      {
        key: `hook:${file}:${owner}`,
        title: `Take the logic of ${owner} out to ${target.name} (${lines(height)})`,
        details: [`${file} → ${target.file}`],
        apply: () =>
          extract({
            module, context, file: target.file, piece, moving, importing: target.name, instead: call,
            text: `export function ${target.name}() {\n  ${reindent(code, piece, "  ")}${result}\n}`,
          }),
      },
    ];
  });
}

/** Several components in one long file: the inner ones get files of their own. */
function splitComponents(module: Module, context: Context): Step[] {
  const { code, file } = module;
  if (code.split("\n").length < BIG && !context.chosen) return [];
  const all = componentsOf(module);
  if (all.length < 2) return [];
  return all.flatMap(({ name, statement, isExported }: Component): Step[] => {
    const key = `component:${file}:${name}`;
    if (isExported || (linesOf(code, statement) < SECTION && !context.chosen?.keys.has(key))) return [];
    const moving = closure(module, statement, statement);
    if (!moving) return [];
    // Another file may have a component with the same name: then the name of this file goes first.
    const free = { ...module, declared: new Map<string, Node>(), imports: new Map() };
    const short = place(free, context, name, "components");
    const long = place(free, context, pascal(path.posix.basename(file).replace(/\..*$/, "")) + name, "components");
    const target = short.name === name ? short : long;
    return [
      {
        key,
        title: `Give ${name} its own file (${lines(linesOf(code, statement))})`,
        details: [`${file} → ${target.file}`],
        apply: () => {
          const start = withComment(code, statement.start);
          const above = code.slice(start, statement.start);
          return extract({
            module, context, file: target.file, piece: { ...statement, start }, moving, instead: "", importing: name,
            text: `${above}export ${code.slice(statement.start, statement.end)}`,
          });
        },
      },
    ];
  });
}

interface Slot {
  start: number;
  end: number;
  kind: "text" | "attribute" | "element";
  name: string;
  /** The component the attribute belongs to: its type is the type of the prop. */
  owner?: string;
  /** Not between tags but inside an expression: render={<Icon />}. */
  isInExpression?: boolean;
}

/** The same markup written several times with other texts. */
function findRepeats(context: Context): Step[] {
  interface Place {
    module: Module;
    element: Node;
    slots: Slot[];
  }
  const groups = new Map<string, Place[]>();
  for (const module of context.modules) {
    const { code } = module;
    for (const { fn } of componentsOf(module)) {
      walk(fn, (element) => {
        if (element.type !== "JSXElement") return;
        const height = linesOf(code, element);
        if (height < 5) return false;
        const used = usedNames([element]);
        const locals = localNames(fn, element);
        if (height > 60 || element.openingElement.name.name === "svg" || hasLongText(code, element) || [...used].some((name) => locals.has(name) || module.declared.has(name))) return;

        const slots: Slot[] = [];
        walk(element, (node, parent) => {
          if (node === element) return;
          const tag = String(parent?.openingElement?.name.name ?? "");
          if (node.type === "JSXText") {
            const raw = code.slice(node.start, node.end);
            const text = raw.trim();
            if (!text) return;
            const start = node.start + raw.indexOf(text);
            const name = /^(?:h[1-6]|Heading)$/.test(tag) ? "title" : /^(?:p|Text)$/.test(tag) ? "text" : /^(?:a|button|Button|Link)$/.test(tag) ? "label" : "caption";
            slots.push({ start, end: start + text.length, kind: "text", name });
          } else if (node.type === "JSXAttribute" && node.name.type === "JSXIdentifier" && node.name.name !== "className" && typeof node.value?.value === "string") {
            const name = String(node.name.name).replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
            const owner = code.slice(parent?.name.start, parent?.name.end);
            slots.push({ start: node.value.start, end: node.value.end, kind: "attribute", name, ...(/^[A-Z]/.test(owner) && { owner: `${owner}.${node.name.name}` }) });
          } else if (node.type === "JSXElement" && node.openingElement.selfClosing && /^[A-Z]/.test(node.openingElement.name.name ?? "")) {
            slots.push({ start: node.start, end: node.end, kind: "element", name: "icon", isInExpression: !/^JSX(?:Element|Fragment)$/.test(parent?.type ?? "") });
            return false;
          }
        });
        let shape = "";
        let from = element.start;
        for (const slot of slots) {
          shape += `${code.slice(from, slot.start)}<<${slot.kind}>>`;
          from = slot.end;
        }
        shape = (shape + code.slice(from, element.end)).replace(/\s+/g, " ");
        // The same name must mean the same thing in every file.
        const outside = [...used].flatMap((name) => {
          const item = module.imports.get(name);
          return item && shape.includes(name) ? [`${name}=${resolveSource(item.source, module.file, context) ?? item.source}`] : [];
        });
        const key = `${shape}|${outside.sort().join()}`;
        groups.set(key, [...(groups.get(key) ?? []), { module, element, slots }]);
      });
    }
  }

  const taken: { file: string; start: number; end: number }[] = [];
  const steps: Step[] = [];
  const size = ({ module, element }: Place) => linesOf(module.code, element);
  for (const [shape, places] of [...groups].sort((a, b) => size(b[1][0]!) - size(a[1][0]!))) {
    const free = places.filter(({ module, element }) => !taken.some((item) => item.file === module.file && element.start < item.end && element.end > item.start));
    const first = free[0];
    if (!first || free.length < 3 || free.length < places.length || shape.length < 160) continue;

    const valueOf = ({ module, slots }: Place, index: number) => module.code.slice(slots[index]!.start, slots[index]!.end);
    const props = new Map<number, { name: string; kind: Slot["kind"]; owner: string | undefined }>();
    const names = new Set<string>();
    for (const [index, slot] of first.slots.entries()) {
      if (free.every((item) => valueOf(item, index) === valueOf(first, index))) continue;
      let name = slot.name;
      for (let number = 2; names.has(name); number++) name = `${slot.name}${number}`;
      names.add(name);
      props.set(index, { name, kind: slot.kind, owner: slot.owner });
    }
    // Entities like &amp; mean something in the markup and nothing in a string.
    const isTricky = free.some((item) => [...props].some(([index, { kind }]) => kind !== "element" && /[&{}\\]|\n/.test(valueOf(item, index))));
    if (props.size > 5 || isTricky) continue;
    for (const { module, element } of free) taken.push({ file: module.file, start: element.start, end: element.end });

    const root = String(first.element.openingElement.name.name ?? "");
    const base = pascal(path.posix.basename(first.module.file).replace(/\..*$/, "")).replace(/^(?:App|Index|Page)$/, "") || "Info";
    const target = place(first.module, context, `${base}${/^(?:li|tr|a|button)$/.test(root) ? "Item" : "Card"}`, "components");
    const inFiles = new Set(free.map(({ module }) => module.file));
    steps.push({
      key: `repeat:${hash(shape)}`,
      title: `Make ${target.name} from the same markup in ${free.length} places (${lines(size(first))} each)`,
      details: [
        props.size > 0 ? `props: ${[...props.values()].map(({ name }) => name).join(", ")}` : "no props, all the places are equal",
        `${[...inFiles].join(", ")} → ${target.file}`,
      ],
      apply() {
        const { module, element, slots } = first;
        const { code } = module;
        // Props are put in first, while the positions are those of the file.
        let filled = code.slice(0, element.start);
        let from = element.start;
        for (const [index, { name }] of [...props].sort(([a], [b]) => a - b)) {
          filled += code.slice(from, slots[index]!.start) + (slots[index]!.isInExpression ? name : `{${name}}`);
          from = slots[index]!.end;
        }
        filled += code.slice(from, element.end);
        const markup = reindent(filled, { type: "Block", start: element.start, end: filled.length }, "    ");

        const list = [...props.values()];
        // An expression may want an element and nothing else, between tags anything goes.
        const elementType = slots.some((item) => item.isInExpression) ? "ReactElement" : "ReactNode";
        const typeOf = (owner: string) => `ComponentProps<typeof ${owner.replace(/\.([^.]+)$/, ">[\"$1\"]")}`;
        const reactTypes = [...(list.some(({ owner }) => owner) ? ["ComponentProps"] : []), ...(list.some(({ kind }) => kind === "element") ? [elementType] : [])];
        const signature = list.length > 0 ? `{ ${list.map(({ name }) => name).join(", ")} }: ${target.name}Props` : "";
        const types = list.length > 0
          ? `interface ${target.name}Props {\n${list.map(({ name, kind, owner }) => `  ${name}: ${kind === "element" ? elementType : owner ? typeOf(owner) : "string"};\n`).join("")}}\n\n`
          : "";
        const isTs = module.file.endsWith(".tsx");
        const component = `${isTs ? types : ""}export function ${target.name}(${isTs ? signature : signature.replace(/: \w+$/, "")}) {\n  return (\n    ${markup}\n  );\n}\n`;
        const parsed = readModule(target.file, component, context.parse);
        const needed = parsed ? usedNames(parsed.body) : new Set<string>();
        for (const name of reactTypes) needed.delete(name);
        const imports = importLines(module, needed, target.file);
        if (reactTypes.length > 0 && isTs) imports.unshift(`import type { ${reactTypes.join(", ")} } from "react";`);

        const result = new Map<string, string | null>([[target.file, `${directive(module)}${imports.length > 0 ? `${imports.join("\n")}\n\n` : ""}${component}`]]);
        for (const file of inFiles) {
          const here = free.filter((item) => item.module.file === file).sort((a, b) => b.element.start - a.element.start);
          const { module: old } = here[0]!;
          let next = old.code;
          for (const item of here) {
            const values = [...props].map(([index, { name, kind }]) => {
              const value = valueOf(item, index);
              if (kind === "attribute") return `${name}=${value}`;
              if (kind === "element") return `${name}={${value}}`;
              return value.includes('"') ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`;
            });
            next = `${next.slice(0, item.element.start)}<${[target.name, ...values].join(" ")} />${next.slice(item.element.end)}`;
          }
          next = dropUnusedImports(file, next, usedNames(here.map((item) => item.element)), context.parse);
          const again = readModule(file, next, context.parse);
          if (again) next = addImport(again, next, `import { ${target.name} } from "${specifier(old, target.file)}";`);
          result.set(file, next);
        }
        return result;
      },
    });
  }
  return steps;
}

/** The file an import leads to, if it is one of the project. */
function resolveSource(source: string, from: string, { files, aliases }: Context): string | undefined {
  const alias = aliases.find(([prefix]) => source.startsWith(prefix));
  const base = source.startsWith(".")
    ? path.posix.join(path.posix.dirname(from), source)
    : alias && path.posix.join(alias[1], source.slice(alias[0].length));
  if (base === undefined) return undefined;
  const endings = ["", ".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx", "/index.js", "/index.jsx"];
  // TypeScript lets "./a.js" mean a.ts.
  return [...endings.map((ending) => base + ending), base.replace(/\.js(x?)$/, ".ts$1")].find((file) => files.has(file));
}

/** Every place where a file names another one. */
function sourcesOf(module: Module): Node[] {
  const found: Node[] = [];
  for (const statement of module.body) {
    walk(statement, (node) => {
      if (/^(?:Import|Export(?:Named|All))Declaration$/.test(node.type) && node.source) found.push(node.source);
      if (node.type === "ImportExpression" && typeof node.source.value === "string") found.push(node.source);
    });
  }
  return found;
}

/** Common components that only one page uses go to the folder of that page. */
function findMoves(context: Context): Step[] {
  const { files, modules, aliases } = context;
  // Such code finds files by their folders, and we cannot see it.
  if ([...files.values()].some((code) => /import\.meta\.glob|require\.context/.test(code))) return [];
  const users = new Map<string, Module[]>();
  for (const module of modules) {
    for (const source of sourcesOf(module)) {
      const target = resolveSource(source.value, module.file, context);
      if (target) users.set(target, [...new Set([...(users.get(target) ?? []), module])]);
    }
  }
  return modules.flatMap((module): Step[] => {
    const { file, code } = module;
    if (!/^(?:src\/)?components\/[^/]+\.[jt]sx$/.test(file)) return [];
    const features = new Set((users.get(file) ?? []).map((user) => /^(?:src\/)?(?:pages|features|views|screens)\/[^/]+(?=\/)/.exec(user.file)?.[0]));
    const [feature] = features;
    if (features.size !== 1 || !feature) return [];
    const target = `${feature}/components/${path.posix.basename(file)}`;
    if (files.has(target)) return [];
    return [
      {
        key: `move:${file}`,
        title: `Move ${path.posix.basename(file)} to the only page that uses it`,
        details: [`${file} → ${target}`],
        apply() {
          const result = new Map<string, string | null>([[file, null]]);
          const rewrite = (text: string, sources: Node[], change: (source: string) => string) => {
            let next = text;
            for (const node of [...sources].sort((a, b) => b.start - a.start)) next = next.slice(0, node.start + 1) + change(node.value) + next.slice(node.end - 1);
            return next;
          };
          result.set(target, rewrite(code, sourcesOf(module), (source) => rebase(source, file, target)));
          for (const user of users.get(file) ?? []) {
            const sources = sourcesOf(user).filter((node) => resolveSource(node.value, user.file, context) === file);
            const next = rewrite(user.code, sources, (source) => {
              const alias = aliases.find(([prefix]) => source.startsWith(prefix));
              const written = /\.[jt]sx?$/.test(source) ? target : target.replace(/\.[jt]sx?$/, "");
              return alias && !source.startsWith(".") ? alias[0] + path.posix.relative(alias[1], written) : relativePath(user.file, written);
            });
            result.set(user.file, next);
          }
          return result;
        },
      },
    ];
  });
}

function findNotes({ modules }: Context, steps: Step[]): string[] {
  return modules.flatMap((module) =>
    componentsOf(module).flatMap(({ name, fn }) => {
      const size = linesOf(module.code, fn);
      const isPlanned = steps.some((step) => step.details.some((line) => line.startsWith(`${module.file} →`)));
      if (size < BIG * 1.5 || isPlanned) return [];
      // The biggest part and what ties it to the component.
      let tie: string[] = [];
      let height = 0;
      walk(fn, (node, parent) => {
        if (node.type !== "JSXElement") return;
        const own = linesOf(module.code, node);
        if (own < SECTION) return false;
        if (!/^JSX(?:Element|Fragment)$/.test(parent?.type ?? "") || own > size * 0.8 || own <= height) return;
        const locals = localNames(fn, node);
        [height, tie] = [own, [...usedNames([node])].filter((item) => locals.has(item))];
      });
      const why = tie.length > 0 ? `, its biggest part uses ${tie.slice(0, 5).join(", ")}${tie.length > 5 ? " and more" : ""}: pass them in props` : "";
      return [`${module.file}: ${name} has ${size} lines${why}`];
    }),
  );
}
