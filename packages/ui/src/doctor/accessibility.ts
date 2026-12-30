import { hideComments, removal, type Problem } from "./problem.ts";

interface Tag {
  name: string;
  start: number;
  /** Right after its ">". */
  end: number;
  isSelfClosing: boolean;
  /** Names of the attributes with their values as written. */
  attributes: Map<string, { value: string; start: number }>;
  /** {...props}: anything can come from outside. */
  hasSpread: boolean;
}

/** Reads an opening tag. Undefined if it is not a tag after all, for example a generic type. */
function readTag(source: string, start: number): Tag | undefined {
  const name = /^<([A-Za-z][\w.]*)(?=[\s/>])/.exec(source.slice(start, start + 80))?.[1];
  if (!name || /[\w$)]/.test(source[start - 1] ?? "")) return undefined;

  const attributes: Tag["attributes"] = new Map();
  let hasSpread = false;
  let at = start + 1 + name.length;
  while (at < source.length) {
    const char = source[at] ?? "";
    if (char === ">") {
      return { name, start, end: at + 1, isSelfClosing: source[at - 1] === "/", attributes, hasSpread };
    }
    if (char === "{") {
      hasSpread = true;
      at = skip(source, at);
      continue;
    }
    const attribute = /^([A-Za-z_@:][\w:.-]*)(\s*=\s*)?/.exec(source.slice(at, at + 200));
    if (!attribute) {
      if (!/[\s/]/.test(char)) return undefined;
      at++;
      continue;
    }
    const from = at + attribute[0].length;
    const to = attribute[2] ? skip(source, from) : from;
    attributes.set(attribute[1] ?? "", { value: source.slice(from, to), start: from });
    at = Math.max(to, at + 1);
  }
  return undefined;
}

/** The position after the string or the {expression} that starts here. */
function skip(source: string, start: number): number {
  const open = source[start] ?? "";
  if (/["'`]/.test(open)) {
    const end = source.indexOf(open, start + 1);
    return end < 0 ? source.length : end + 1;
  }
  if (open !== "{") return start + (/^[^\s>]*/.exec(source.slice(start, start + 200))?.[0].length ?? 0);
  let depth = 0;
  for (let at = start; at < source.length; at++) {
    const char = source[at] ?? "";
    if (char === "{") depth++;
    else if (char === "}" && --depth === 0) return at + 1;
    // An apostrophe in a text has no pair on its line.
    else if (/["'`]/.test(char)) {
      const end = source.indexOf(char, at + 1);
      if (end > 0 && (char === "`" || !source.slice(at, end).includes("\n"))) at = end;
    }
  }
  return source.length;
}

/** Names imported from icon packages: <Trash /> shows no text. */
function iconNames(source: string): Set<string> {
  const names = new Set(["svg"]);
  for (const [, list = "", from = ""] of source.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']([^"']+)["']/g)) {
    if (!/icon|lucide|phosphor/i.test(from)) continue;
    for (const item of list.split(",")) names.add(item.trim().split(/\s+/).pop() ?? "");
  }
  return names;
}

/** Whether there is nothing but icons between the tags. Unsure means no. */
function hasOnlyIcons(content: string, icons: Set<string>): boolean {
  let count = 0;
  let at = 0;
  while (at < content.length) {
    if (/\s/.test(content[at] ?? "")) {
      at++;
      continue;
    }
    const tag = content[at] === "<" ? readTag(content, at) : undefined;
    if (!tag || !icons.has(tag.name) || tag.attributes.has("aria-label")) return false;
    const close = tag.isSelfClosing ? tag.end : content.indexOf(`</${tag.name}>`, tag.end) + tag.name.length + 3;
    if (close < tag.end || content.slice(tag.end, close).includes("<title")) return false;
    count++;
    at = close;
  }
  return count > 0;
}

const FIELDS = new Set(["input", "textarea", "select"]);
const NO_LABEL_NEEDED = /hidden|submit|button|reset|image/;

export function checkAccessibility(original: string): Problem[] {
  const source = hideComments(original);
  const icons = iconNames(source);
  const hasNextImage = /from\s*["']next\/image["']/.test(source);
  const problems: Problem[] = [];

  for (const match of source.matchAll(/<(?=[A-Za-z])/g)) {
    const tag = readTag(source, match.index);
    if (!tag) continue;
    const { name, attributes } = tag;
    const has = (...names: string[]) => names.some((item) => attributes.has(item));
    const report = (message: string, edits?: Problem["edits"]) =>
      problems.push({ rule: "accessibility", index: tag.start, message, ...(edits && { edits }) });

    const order = attributes.get("tabIndex") ?? attributes.get("tabindex");
    if (order && /^["'{]+[1-9]\d*["'}]+$/.test(order.value)) {
      report(`tabIndex above 0 breaks the order of the Tab key → 0`, [
        { start: order.start, end: order.start + order.value.length, text: order.value.replace(/\d+/, "0") },
      ]);
    }
    if (tag.hasSpread) continue;

    if ((name === "img" || (name === "Image" && hasNextImage)) && !has("alt", "aria-hidden")) {
      report(`<${name}> without alt: say what is in the picture, or alt="" if it only decorates`);
    }
    if (name === "html" && !has("lang")) report(`<html> without lang: screen readers do not know the language`);

    const isIconOnly = attributes.has("iconOnly") && !/false/.test(attributes.get("iconOnly")?.value ?? "");
    // <Trigger render={<Button />}>: the name and the content are on the one that renders it.
    const isRendered = /\w=\{\s*$/.test(source.slice(0, tag.start));
    if (!isRendered && (name === "button" || name === "Button" || name === "a") && !has("aria-label", "aria-labelledby", "title", "aria-hidden")) {
      const close = tag.isSelfClosing ? -1 : source.indexOf(`</${name}>`, tag.end);
      const content = close < 0 ? "" : source.slice(tag.end, close);
      if (hasOnlyIcons(content, icons) || (isIconOnly && !content.includes("sr-only"))) {
        report(`<${name}> with just an icon has no name: add aria-label`);
      }
    }

    if (FIELDS.has(name) && !has("id", "aria-label", "aria-labelledby", "title", "hidden") && !NO_LABEL_NEEDED.test(attributes.get("type")?.value ?? "")) {
      const before = source.slice(0, tag.start).toLowerCase();
      const isInLabel = before.lastIndexOf("<label") > before.lastIndexOf("</label");
      if (!isInLabel) report(`<${name}> without a label: put it inside <label> or add aria-label`);
    }

    // Clicks caught on their way, or a bigger area for a field inside: there is something else to press.
    const isHelper = /currentTarget|stopPropagation|\.focus\(/.test(attributes.get("onClick")?.value ?? "");
    if (!isHelper && (name === "div" || name === "span") && has("onClick") && !has("role", "aria-hidden") && !has("onKeyDown", "onKeyUp")) {
      report(`<${name}> with onClick does not work from the keyboard: use <button>`);
    }
  }

  // Removing the class brings back the outline of the browser.
  for (const match of source.matchAll(/(?<=(["'`])(?:(?!\1)[^])*)\bfocus(?:-visible)?:outline-(?:none|hidden)(?=[\s"'`])/g)) {
    const from = Math.max(...['"', "'", "`"].map((quote) => source.lastIndexOf(quote, match.index)));
    const text = source.slice(from + 1).split(/["'`]/)[0] ?? "";
    const others = text.replace(match[0], "");
    if (/\bfocus(-visible|-within)?:(?!outline-(none|hidden))/.test(others)) continue;
    problems.push({
      rule: "accessibility",
      index: match.index,
      message: `${match[0]} hides where the keyboard focus is → removed`,
      edits: [removal(source, match.index, match[0])],
    });
  }
  return problems;
}
