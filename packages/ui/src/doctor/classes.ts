import { contrast, luminance, over, parseColor, ratio, type Color } from "./color.ts";
import { hideComments, removal, type Problem } from "./problem.ts";
import { TOKENS, tokenColor, type Scheme } from "./theme.ts";

const GRAYS = "slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe";
const HUES = "red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const PALETTE = new RegExp(`^(?:(white|black)|(${GRAYS}|${HUES})-(\\d{2,3}))$`);
const IS_GRAY = new RegExp(`^(${GRAYS})$`);
const COLOR_CLASS =
  /^(bg|text|border(?:-[trblxyse])?|divide|outline|ring|ring-offset|fill|stroke|accent|caret|decoration|placeholder|from|via|to)-(.+?)(?:\/([\w.[\]%]+))?$/;
const SPACING_CLASS =
  /^(-?)((?:p|m)[xytrblse]?|gap(?:-[xy])?|space-[xy])-\[(-?)(\d*\.?\d+)(px|rem)\]$/;

/** A class like "dark:hover:bg-white!", taken apart. */
interface Token {
  text: string;
  start: number;
  variants: string[];
  /** The class without variants and "!". */
  base: string;
  utility: string;
  /** The name of the color or its value, without opacity. */
  color: string;
  opacity: string | undefined;
  tone: Tone | undefined;
}

/** What kind of color it is, when it is not from the theme. */
interface Tone {
  family: "white" | "black" | "gray" | "red" | "other";
  shade: number;
}

/** Every string of the file: classes live in attributes, in constants and in calls of twMerge. */
function* strings(source: string): Generator<{ text: string; start: number }> {
  const pattern = /\bclass(?:Name)?=(["'])([^]*?)\1|"([^"\n]*)"|'([^'\n]*)'|`((?:[^`\\]|\\.)*)`/g;
  for (const match of source.matchAll(pattern)) {
    const text = match[2] ?? match[3] ?? match[4] ?? match[5] ?? "";
    yield { text, start: match.index + match[0].length - 1 - text.length };
  }
}

function toneOf(name: string): Tone | undefined {
  const palette = PALETTE.exec(name);
  if (palette) {
    const [, plain, hue = "", shade] = palette;
    if (plain) return { family: plain as "white" | "black", shade: 0 };
    return { family: IS_GRAY.test(hue) ? "gray" : hue === "red" ? "red" : "other", shade: Number(shade) };
  }
  const value = /^\[(?:color:)?(#[\da-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab|lab|lch)\(.+\))\]$/.exec(name)?.[1];
  if (!value) return undefined;
  const color = parseColor(value);
  if (!color || color.alpha < 1 || Math.max(...color.rgb) - Math.min(...color.rgb) > 0.1) return { family: "other", shade: 0 };
  const light = luminance(color);
  if (light > 0.98) return { family: "white", shade: 0 };
  if (light === 0) return { family: "black", shade: 0 };
  // How light the grays of Tailwind are, from 50 to 900.
  const steps = [0.95, 0.9, 0.8, 0.66, 0.37, 0.17, 0.09, 0.04, 0.014, 0.009];
  const index = steps.reduce((best, step, i) => (Math.abs(step - light) < Math.abs((steps[best] ?? 0) - light) ? i : best), 0);
  return { family: "gray", shade: index === 0 ? 50 : index * 100 };
}

function tokensOf(text: string, start: number): Token[] {
  return [...text.matchAll(/[^\s"'`{}]+/g)].map((match) => {
    // A colon inside brackets belongs to the value: [&:hover], [color:red].
    const parts = match[0].split(/:(?![^[]*\])/);
    const base = (parts.pop() ?? "").replace(/^!|!$/g, "");
    const [, utility = "", color = "", opacity] = COLOR_CLASS.exec(base) ?? [];
    return { text: match[0], start: start + match.index, variants: parts, base, utility, color, opacity, tone: toneOf(color) };
  });
}

const isDark = ({ family, shade }: Tone) => family === "black" || (family === "gray" && shade >= 800);
const isPlain = (token: Token) => token.variants.length === 0;

/** The theme color that plays the same role. */
function replacement(token: Token, group: Token[], hasDarkPrimary: boolean): string | undefined {
  const { tone, utility } = token;
  if (!tone || token.opacity) return undefined;
  const { family, shade } = tone;
  const fill = group.find((item) => item.utility === "bg" && isPlain(item));
  const isPrimary = fill?.color === "primary" || (hasDarkPrimary && fill?.tone !== undefined && !fill.opacity && isDark(fill.tone));

  if (utility === "text") {
    if (family === "white") {
      if (isPrimary && (fill?.color === "primary" || group.some(isWhiteText))) return "text-primary-fg";
      const isDanger = fill?.color === "danger" || (fill?.tone && replacement(fill, group, hasDarkPrimary) === "bg-danger");
      return isDanger ? "text-danger-fg" : undefined;
    }
    if (family === "black" || (family === "gray" && shade >= 700)) return "text-fg";
    if (family === "gray" && shade >= 400) return "text-muted";
    if (family === "red" && shade >= 500 && shade <= 700) return "text-danger";
  }
  if (utility === "bg") {
    if (family === "white") return "bg-bg";
    if (family === "gray" && shade <= 200) return shade === 50 ? "bg-surface" : shade === 100 ? "bg-soft" : "bg-strong";
    // Black with white text is what the primary color looks like, until the user picks another one.
    if (isPrimary && group.some(isWhiteText)) {
      if (isPlain(token) && isDark(tone)) return "bg-primary";
      if (token.variants.join() === "hover" && family === "gray" && shade >= 600) return "bg-primary/85";
    }
    if (family === "red" && shade >= 500 && shade <= 700) return isPlain(token) ? "bg-danger" : "bg-danger/85";
    if (family === "red" && shade <= 100) return "bg-danger/12";
  }
  if (utility.startsWith("border") || utility === "divide") {
    if (family === "gray" && shade <= 300) return `${utility}-line`;
    if (family === "gray" && shade <= 500) return `${utility}-field`;
    if (family === "red" && shade >= 300 && shade <= 700) return `${utility}-danger`;
  }
  return undefined;
}
const isWhiteText = (token: Token) =>
  token.utility === "text" && isPlain(token) && (token.tone?.family === "white" || token.color === "primary-fg");

interface Options {
  schemes: Scheme[];
  /** Palette colors the user has redefined in CSS: those are from the theme too. */
  own: Set<string>;
}

export function checkClasses(source: string, { schemes, own }: Options): Problem[] {
  const groups = [...strings(hideComments(source))].map(({ text, start }) => ({
    tokens: tokensOf(text, start).map((token) => (own.has(token.color) ? { ...token, tone: undefined } : token)),
    // Classes on both sides of a condition are not on the element together.
    isWhole: !text.includes("${"),
  }));
  const primary = schemes[0] && tokenColor(schemes, schemes[0], "primary");
  const hasDarkPrimary = primary !== undefined && luminance(primary) < 0.03;

  // Gray text inside a dark box would vanish if it became the gray of the theme. The box can be an
  // element far above, so one in the file is enough to leave such text to a person. Buttons and
  // labels do not count: they hold only their own text.
  const isSmall = (start: number) => /<(?:button|Button|a|Link|span|Badge|kbd)\b[^<]*$/.test(source.slice(Math.max(0, start - 600), start));
  const hasDarkBox = groups.some(({ tokens }) =>
    tokens.some((token) => !isSmall(token.start) && token.utility === "bg" && isPlain(token) && !token.opacity &&
      (token.color === "primary" || token.color === "fg" ||
        (token.tone && token.tone.family !== "white" && replacement(token, tokens, false) === undefined))),
  );

  // White and black that lie over a picture must not change with the theme.
  const hasPicture = groups.some(({ tokens }) =>
    tokens.some((token) => token.tone?.family === "black" && token.opacity && /^(bg|from|via|to)$/.test(token.utility)),
  );
  const isMeant = (token: Token, group: Token[], start: number) => {
    if (token.tone?.family !== "white" && token.tone?.family !== "black") return false;
    // Neither must the handle of a switch and the background of a logo or a QR code.
    const isHandle = group.some((item) => item.base === "rounded-full") && group.some((item) => /^(size|h)-/.test(item.base));
    const isImage = /<(?:img|Image)\b(?:(?!\/>)[^])*$/.test(source.slice(Math.max(0, start - 600), start));
    return hasPicture || (token.utility === "bg" && (isHandle || isImage));
  };

  return groups.flatMap(({ tokens, isWhole }) => [
    ...tokens.flatMap((token) => (isMeant(token, tokens, token.start) ? [] : checkColor(source, token, tokens, hasDarkPrimary, hasDarkBox)) ?? checkSpacing(token) ?? []),
    ...(isWhole ? checkContrast(tokens, schemes) : []),
  ]);
}

/** Puts another class in the same place, with the same variants and "!". */
function swap(token: Token, base: string): Problem["edits"] {
  const at = token.start + token.text.lastIndexOf(token.base);
  return [{ start: at, end: at + token.base.length, text: base }];
}

function checkColor(source: string, token: Token, group: Token[], hasDarkPrimary: boolean, hasDarkBox: boolean): Problem | undefined {
  const { tone, utility } = token;
  if (!tone) return undefined;
  // See-through black and white are shades and highlights, they work in any theme.
  if ((tone.family === "white" || tone.family === "black") && token.opacity) return undefined;
  const problem = { rule: "color" as const, index: token.start };
  const label = `${token.text} is not a color of the theme`;

  if (token.variants.includes("dark")) {
    const variants = token.variants.filter((variant) => variant !== "dark").join();
    const light = group.find((item) => item.utility === utility && item.tone && item.variants.join() === variants);
    const target = light && replacement(light, group, hasDarkPrimary);
    if (!light || !target || isRisky(light, group, target, hasDarkBox)) return { ...problem, message: label };
    return {
      ...problem,
      message: `${token.text} is not needed, ${target} changes with the theme`,
      edits: [removal(source, token.start, token.text)],
    };
  }

  const target = replacement(token, group, hasDarkPrimary);
  // White text depends on what it lies on, and that is reported on its own.
  if (!target && (tone.family === "white" || tone.family === "black")) return undefined;
  if (!target) return { ...problem, message: label };
  if (isRisky(token, group, target, hasDarkBox)) {
    return { ...problem, message: `${label}, maybe ${target}: depends on what is behind it` };
  }
  return { ...problem, message: `${label} → ${[...token.variants, target].join(":")}`, edits: swap(token, target)! };
}

function isRisky(token: Token, group: Token[], target: string, hasDarkBox: boolean): boolean {
  if (token.utility === "bg") {
    // The background would follow the dark theme, and the text on it, left to a person, would not.
    const hasDarkTwin = group.some((item) => item.utility === "bg" && item.variants.join() === ["dark", ...token.variants].join());
    return hasDarkBox && !hasDarkTwin && !/^bg-(primary|danger)/.test(target);
  }
  if (token.utility !== "text" || /^text-(primary|danger)-fg$/.test(target)) return false;
  const fill = group.find((item) => item.utility === "bg" && isPlain(item) && (item.tone || TOKENS.includes(item.color)));
  if (!fill) return hasDarkBox;
  if (fill.tone) return !/^bg-(bg|surface|soft|strong|danger\/12)$/.test(replacement(fill, group, false) ?? "");
  return ["primary", "danger", "fg"].includes(fill.color) && !fill.opacity;
}

function checkSpacing(token: Token): Problem | undefined {
  const [, sign = "", utility = "", minus = "", number, unit] = SPACING_CLASS.exec(token.base) ?? [];
  if (!utility) return undefined;
  const size = Number(number) * (unit === "rem" ? 16 : 1);
  // Up to 3px it is an optical fix, not a distance.
  if (size < 4) return undefined;
  // Tailwind steps are 4px, halves included.
  const step = Math.round(size / 2) / 2;
  const next = `${sign || minus ? "-" : ""}${utility}-${step}`;
  const shown = step * 4 === size ? "the same size" : `${step * 4}px`;
  return {
    rule: "spacing",
    index: token.start,
    message: `${token.text} is outside of the spacing scale → ${next} (${shown})`,
    edits: swap(token, next)!,
  };
}

function checkContrast(tokens: Token[], schemes: Scheme[]): Problem[] {
  const last = (utility: string) =>
    tokens.filter((item) => item.utility === utility && isPlain(item) && (TOKENS.includes(item.color) || /^\[#/.test(item.color))).at(-1);
  const [text, fill] = [last("text"), last("bg")];
  if (!text || !fill) return [];
  const min = tokens.some((item) => /^text-[2-9]xl$/.test(item.base)) ? 3 : 4.5;

  const colorOf = (token: Token, scheme: Scheme): Color | undefined => {
    const color = parseColor(token.color.replace(/^\[|\]$/g, "")) ?? tokenColor(schemes, scheme, token.color);
    const opacity = token.opacity === undefined ? 1 : Number(token.opacity) / 100;
    return color && Number.isFinite(opacity) ? { ...color, alpha: color.alpha * opacity } : undefined;
  };
  const measure = (scheme: Scheme, front: (scheme: Scheme) => Color | undefined) => {
    const [page, back, top] = [tokenColor(schemes, scheme, "bg"), colorOf(fill, scheme), front(scheme)];
    if (!page || !back || !top) return undefined;
    const behind = over(back, page);
    return contrast(over(top, behind), behind);
  };

  const worst = schemes
    .map((scheme) => ({ scheme, value: measure(scheme, (item) => colorOf(text, item)) }))
    .filter((item) => item.value !== undefined && item.value < min)
    .sort((a, b) => (a.value ?? 0) - (b.value ?? 0))[0];
  if (!worst) return [];

  const next = !fill.opacity && /^(primary|danger)$/.test(fill.color) ? `${fill.color}-fg` : "fg";
  const isBetter = schemes.every((scheme) => (measure(scheme, (item) => tokenColor(schemes, item, next)) ?? 0) >= min);
  const message = `${text.text} on ${fill.text} has contrast ${ratio(worst.value ?? 0)} in the ${worst.scheme.name} theme, needs ${min}`;
  return [
    isBetter
      ? { rule: "contrast", index: text.start, message: `${message} → text-${next}`, edits: swap(text, `text-${next}`)! }
      : { rule: "contrast", index: text.start, message },
  ];
}

/** Colors written as values in CSS and in style={{ }}. What to put instead is up to a person. */
export function checkValues(source: string, isCss: boolean): Problem[] {
  const value = String.raw`#[\da-fA-F]{3,8}\b|(?:rgba?|hsla?|oklch)\([\d.%\s,/-]+(?:deg)?[\d.%\s,/-]*\)`;
  const pattern = isCss
    ? new RegExp(String.raw`(?<=[{;\s])(?:color|background(?:-color)?|border(?:-[a-z]+)*|outline(?:-color)?|fill|stroke)\s*:[^;{}]*?(${value})`, "g")
    : new RegExp(String.raw`\b(?:color|background(?:Color)?|border(?:[A-Z][a-z]+)*Color|outlineColor|fill|stroke)\s*:\s*["'](${value})["']`, "g");
  return [...hideComments(source).matchAll(pattern)].map((match) => ({
    rule: "color",
    index: match.index,
    message: `${match[1]} is not a color of the theme, use a variable like var(--jasro-fg)`,
  }));
}
