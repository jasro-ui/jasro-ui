import { walk, type Node, type Parse } from "../parser.ts";
import { currentClasses, type Group } from "./classes.ts";

/** Where an element of the page is written: "src/app.tsx:120", the file and the position in it. */
export const AT = "data-jasro-at";
/** The same for the component that rendered it. It gets into the page if the component passes its props on. */
export const USE = "data-jasro-use";

/** They take no extra props, or complain about them. */
const SILENT = /^(?:React\.)?(?:Fragment|Suspense|StrictMode|Profiler|Activity|ViewTransition)$|(?:Provider|Consumer|Context)$/;

const nameOf = (code: string, tag: Node) => code.slice(tag.name.start, tag.name.end);

/** Adds to every element where it is written. All on the same lines, so errors still point to the right ones. */
export function mark(code: string, file: string, parse: Parse): string | undefined {
  // Elements of these are not HTML, an unknown prop would break them.
  if (/["'](?:@react-three\/|@react-pdf\/|react-konva|ink["'])/.test(code) || /["&\n]/.test(file)) return undefined;
  const program = parse(file, code);
  if (!program) return undefined;

  const places: [at: number, text: string][] = [];
  walk(program, (node) => {
    if (node.type !== "JSXElement") return;
    const tag = node.openingElement as Node;
    const name = nameOf(code, tag);
    if (SILENT.test(name)) return;
    const attribute = /^[a-z][^.]*$/.test(name) ? AT : USE;
    places.push([tag.typeArguments?.end ?? tag.name.end, ` ${attribute}="${file}:${node.start}"`]);
  });
  if (places.length === 0) return undefined;

  let result = "";
  let from = 0;
  for (const [at, text] of places.sort((a, b) => a[0] - b[0])) {
    result += code.slice(from, at) + text;
    from = at;
  }
  return result + code.slice(from);
}

export interface Target {
  name: string;
  line: number;
  /** Undefined: the classes are put together by code, and one place to change them cannot be found. */
  classes: string | undefined;
  isPartial: boolean;
  current: Partial<Record<Group, string>>;
  /** Undefined: there is something besides plain text inside. */
  text: string | undefined;
}

export class EditError extends Error {}

function find(code: string, file: string, start: number, parse: Parse): { element: Node; program: Node } {
  const program = parse(file, code);
  if (!program) throw new EditError(`${file} has a syntax error`);
  let found: Node | undefined;
  walk(program, (node) => {
    if (node.type === "JSXElement" && node.start === start) found = node;
    return !found && node.start <= start && node.end >= start;
  });
  if (!found) throw new EditError("The file has changed, choose the element again");
  return { element: found, program };
}

interface Slot {
  start: number;
  end: number;
  /** What surrounds the text in the code. */
  quote: string;
  /** Code adds more classes after these, and they can win. */
  isPartial?: boolean;
  /** There is no attribute yet. */
  isNew?: boolean;
}

/**
 * Follows the code to the string an element always has: cn("p-4", isOpen && "...", className) starts
 * with it, a constant is it, and a function of the same file returns one of these.
 */
function resolve(value: Node, program: Node, depth = 0): Node | undefined {
  if (depth > 4) return undefined;
  const top = (program.body as Node[]).map((item) => (item.type === "ExportNamedDeclaration" ? (item.declaration as Node | null) : item));
  if (value.type === "Identifier") {
    const constants = top.flatMap((item) => (item?.type === "VariableDeclaration" && item.kind === "const" ? (item.declarations as Node[]) : []));
    const init = constants.find((item) => item.id.name === value.name)?.init as Node | undefined;
    return init && resolve(init, program, depth + 1);
  }
  if (value.type === "CallExpression") {
    const { name } = value.callee;
    if (/^(?:twMerge|twJoin|cn|cx|clsx|classNames)$/.test(name)) {
      return value.arguments[0] && resolve(value.arguments[0], program, depth + 1);
    }
    const body = top.find((item) => item?.type === "FunctionDeclaration" && item.id.name === name)?.body.body as Node[] | undefined;
    const [only] = body ?? [];
    return only?.type === "ReturnStatement" && only.argument ? resolve(only.argument, program, depth + 1) : undefined;
  }
  return value;
}

/** The text between quotes that holds the classes. */
function classSlot(element: Node, program: Node): Slot | undefined {
  const tag = element.openingElement as Node;
  const attribute = (tag.attributes as Node[]).find((item) => item.type === "JSXAttribute" && item.name.name === "className");
  if (!attribute) {
    const at = tag.typeArguments?.end ?? tag.name.end;
    return { start: at, end: at, quote: '"', isNew: true };
  }
  let value = attribute.value as Node | null | undefined;
  if (value?.type === "JSXExpressionContainer") value = value.expression as Node;
  const written = value;
  value = value && resolve(value, program);
  if (!value) return undefined;
  const slot = { start: value.start + 1, end: value.end - 1, isPartial: value !== written };
  if (value.type === "Literal" && typeof value.value === "string") return { ...slot, quote: String(value.raw)[0] ?? '"' };
  if (value.type === "TemplateLiteral" && value.expressions.length === 0) return { ...slot, quote: "`" };
  return undefined;
}

/** The only text inside the element, without the spaces around it. */
function textSlot(code: string, element: Node): { start: number; end: number; text: string } | undefined {
  const inside = (element.children as Node[]).filter((child) => child.type !== "JSXText" || code.slice(child.start, child.end).trim());
  const [only] = inside;
  if (!only || inside.length > 1) return undefined;
  if (only.type === "JSXExpressionContainer" && typeof only.expression.value === "string") {
    return { start: only.start, end: only.end, text: only.expression.value };
  }
  const raw = code.slice(only.start, only.end);
  if (only.type !== "JSXText" || raw.includes("&")) return undefined;
  const text = raw.trim();
  const start = only.start + raw.indexOf(text);
  return { start, end: start + text.length, text: text.replace(/\s*\n\s*/g, " ") };
}

export function describe(code: string, file: string, start: number, parse: Parse): Target {
  const { element, program } = find(code, file, start, parse);
  const slot = classSlot(element, program);
  const classes = slot && code.slice(slot.start, slot.end).replace(/\s+/g, " ").trim();
  return {
    name: nameOf(code, element.openingElement),
    line: code.slice(0, start).split("\n").length,
    classes,
    current: currentClasses(classes ?? ""),
    isPartial: slot?.isPartial ?? false,
    text: textSlot(code, element)?.text,
  };
}

export function editClasses(code: string, file: string, start: number, parse: Parse, change: (old: string) => string): string {
  const { element, program } = find(code, file, start, parse);
  const slot = classSlot(element, program);
  if (!slot) throw new EditError("The classes of this element are put together by code, change them in the editor");
  const next = change(code.slice(slot.start, slot.end));
  if (/[\\{}<>]/.test(next.replace(/\[[^\s]*\]/g, "")) || next.includes(slot.quote)) throw new EditError("These classes cannot be written here");
  const text = slot.isNew ? (next ? ` className="${next}"` : "") : next;
  return code.slice(0, slot.start) + text + code.slice(slot.end);
}

export function editText(code: string, file: string, start: number, parse: Parse, next: string): string {
  const slot = textSlot(code, find(code, file, start, parse).element);
  if (!slot) throw new EditError("There is not only text inside, change it in the editor");
  // Signs that mean something in JSX, and spaces that it would drop.
  const isPlain = next !== "" && next === next.trim() && !/[{}<>&\n]/.test(next);
  return code.slice(0, slot.start) + (isPlain ? next : `{${JSON.stringify(next)}}`) + code.slice(slot.end);
}
