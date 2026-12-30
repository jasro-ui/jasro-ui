/** Red, green and blue from 0 to 1, and how opaque it is. */
export interface Color {
  rgb: [number, number, number];
  alpha: number;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const part = (text: string, whole = 1) => (text.endsWith("%") ? Number.parseFloat(text) / 100 : Number(text) / whole);

/** Reads hex, rgb() and oklch(). Undefined for everything else: names, var(), color-mix(). */
export function parseColor(text: string): Color | undefined {
  const value = text.trim().toLowerCase().replaceAll("_", " ");
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value)?.[1];
  if (hex) {
    const full = hex.length < 6 ? hex.replace(/./g, "$&$&") : hex;
    const at = (index: number) => Number.parseInt(full.slice(index, index + 2), 16) / 255;
    return { rgb: [at(0), at(2), at(4)], alpha: full.length === 8 ? at(6) : 1 };
  }

  const call = /^(rgba?|oklch)\(([^()]*)\)$/.exec(value);
  const args = call?.[2]?.split(/[\s,/]+/).filter(Boolean) ?? [];
  const [a, b, c, d = "1"] = args;
  if (!a || !b || !c || args.length > 4) return undefined;
  const alpha = part(d);
  const rgb: Color["rgb"] =
    call?.[1] === "oklch"
      ? fromOklch(part(a), b.endsWith("%") ? part(b) * 0.4 : Number(b), Number.parseFloat(c))
      : [part(a, 255), part(b, 255), part(c, 255)];
  return [...rgb, alpha].every(Number.isFinite) ? { rgb, alpha } : undefined;
}

function fromOklch(l: number, chroma: number, hue: number): Color["rgb"] {
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const encode = (v: number) => clamp(v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  return [
    encode(4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z),
    encode(-1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z),
    encode(-0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z),
  ];
}

export function toHex({ rgb }: Color): string {
  return `#${rgb.map((v) => Math.round(clamp(v) * 255).toString(16).padStart(2, "0")).join("")}`;
}

/** The color one sees when a see-through one lies on another. */
export function over(top: Color, bottom: Color): Color {
  const mix = (index: 0 | 1 | 2) => top.rgb[index] * top.alpha + bottom.rgb[index] * (1 - top.alpha);
  return { rgb: [mix(0), mix(1), mix(2)], alpha: 1 };
}

export function luminance({ rgb }: Color): number {
  const [r, g, b] = rgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)) as Color["rgb"];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** From 1 to 21, as WCAG counts it. */
export function contrast(a: Color, b: Color): number {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Rounded down: 4.49 must not look like the 4.5 it is compared with. */
export const ratio = (value: number) => (Math.floor(value * 10) / 10).toFixed(1);

/** The closest darker or lighter color that reads well on all the given ones. */
export function readable(color: Color, others: Color[], min: number): Color | undefined {
  const isLighter = others.every((other) => luminance(color) >= luminance(other));
  const end: Color = { rgb: isLighter ? [1, 1, 1] : [0, 0, 0], alpha: 1 };
  for (let step = 1; step <= 100; step++) {
    // Through hex, because the rounded color is the one that gets written.
    const next = parseColor(toHex(over({ ...end, alpha: step / 100 }, color)));
    if (next && others.every((other) => contrast(next, other) >= min)) return next;
  }
  return undefined;
}
