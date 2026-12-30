import { contrast, over, parseColor, ratio, readable, toHex, type Color } from "./color.ts";
import { hideComments, type Problem } from "./problem.ts";

interface Variable {
  value: string;
  start: number;
  end: number;
}

/** One look of the interface: light, dark by choice, dark by the system. */
export interface Scheme {
  name: string;
  isDark: boolean;
  variables: Map<string, Variable>;
}

export function readTheme(source: string): Scheme[] {
  const schemes: Scheme[] = [];
  // Innermost blocks only: the selector is what stands between the previous bracket and this one.
  for (const block of hideComments(source).matchAll(/([^{}]*)\{([^{}]*)\}/g)) {
    const [, selector = "", body = ""] = block;
    const start = block.index + selector.length + 1;
    const found = [...body.matchAll(/(--jasro-([\w-]+)\s*:\s*)([^;]*?)\s*(?=;|$)/g)];
    if (found.length === 0) continue;

    const isSystem = selector.includes(":not(");
    const isDark = isSystem || selector.includes("dark");
    const name = isSystem ? "system dark" : isDark ? "dark" : "light";
    let scheme = schemes.find((item) => item.name === name);
    if (!scheme) schemes.push((scheme = { name, isDark, variables: new Map() }));
    for (const [index, item] of found.entries()) {
      const at = start + (found[index]?.index ?? 0) + (item[1] ?? "").length;
      const value = item[3] ?? "";
      scheme.variables.set(item[2] ?? "", { value, start: at, end: at + value.length });
    }
  }
  return schemes;
}

/** A dark scheme repeats only what differs, the rest comes from the light one. */
function variableOf(schemes: Scheme[], scheme: Scheme, name: string): Variable | undefined {
  return scheme.variables.get(name) ?? schemes.find((item) => !item.isDark)?.variables.get(name);
}

/** Tailwind color names whose variable is called differently, or which are made of the text color. */
const ALIAS: Record<string, [name: string, alpha: number]> = {
  field: ["border", 1],
  faint: ["fg", 0.03],
  soft: ["fg", 0.08],
  strong: ["fg", 0.13],
};
export const TOKENS = [
  "bg", "fg", "muted", "surface", "line", "field", "primary", "primary-fg", "danger", "danger-fg", "faint", "soft", "strong",
];

export function tokenColor(schemes: Scheme[], scheme: Scheme, token: string): Color | undefined {
  const [name, alpha] = ALIAS[token] ?? [token, 1];
  const color = parseColor(variableOf(schemes, scheme, name)?.value ?? "");
  return color && { ...color, alpha: color.alpha * alpha };
}

/** The color that is moved when they are too close, what it must stand out from, and how much. */
const PAIRS: { move: string; from: string[]; min: number; what: string }[] = [
  { move: "fg", from: ["bg", "surface"], min: 4.5, what: "text" },
  { move: "muted", from: ["bg", "surface"], min: 4.5, what: "quiet text" },
  // The fill moves and not the text on it: white on a slightly darker brand color stays white.
  { move: "primary", from: ["primary-fg"], min: 4.5, what: "text on a primary button" },
  { move: "danger", from: ["danger-fg", "bg"], min: 4.5, what: "danger text" },
  { move: "border", from: ["bg"], min: 3, what: "borders of fields" },
];

export function checkTheme(source: string): { problems: Problem[]; unread: string[] } {
  const schemes = readTheme(source);
  const problems: Problem[] = [];
  const unread = new Set<string>();

  for (const scheme of schemes) {
    for (const { move, from, min, what } of PAIRS) {
      const variable = variableOf(schemes, scheme, move);
      const read = (name: string) => {
        const text = variableOf(schemes, scheme, name)?.value;
        const color = parseColor(text ?? "");
        if (text && !color) unread.add(`--jasro-${name}: ${text}`);
        return color;
      };
      const color = read(move);
      const others = from.map((name) => ({ name, color: read(name) }));
      if (!variable || !color) continue;

      const known = others.flatMap((other) => (other.color ? [{ name: other.name, color: other.color }] : []));
      const worst = known
        .map((other) => ({ ...other, value: contrast(over(color, other.color), other.color) }))
        .sort((a, b) => a.value - b.value)[0];
      if (!worst || worst.value >= min) continue;

      // An inherited value belongs to the light scheme: changing it here would break that one.
      const own = scheme.variables.has(move);
      const next = own ? readable(color, known.map((other) => other.color), min) : undefined;
      problems.push({
        rule: "contrast",
        index: variable.start,
        message:
          `${what} in the ${scheme.name} theme: --jasro-${move} against --jasro-${worst.name} is ` +
          `${ratio(worst.value)}, needs ${min}${next ? ` → ${toHex(next)}` : ""}`,
        ...(next && { edits: [{ start: variable.start, end: variable.end, text: toHex(next) }] }),
      });
    }
  }
  return { problems, unread: [...unread] };
}
