// oxlint-disable-next-line no-restricted-imports -- тема лежит в библиотеке, алиаса для неё нет
import { THEME } from "../../../../packages/ui/src/theme.ts";

export type ThemeName = "light" | "dark";

export interface PaletteColor {
  /** Имя в классах Tailwind: bg-primary, text-primary. */
  name: string;
  /** Переменная из jasro.css. У прозрачных цветов её нет: они считаются из цвета текста. */
  variable?: string;
  value: Record<ThemeName, string>;
}

/** Значения берём из самой темы, поэтому страница не может с ней разойтись. */
const readTheme = (selector: string) => {
  const start = THEME.indexOf(`${selector} {`);
  const block = THEME.slice(start, THEME.indexOf("}", start));
  return new Map([...block.matchAll(/(--jasro-[\w-]+): (#\w{6});/g)].map(([, k, v]) => [k!, v!]));
};

const light = readTheme(":root");
const dark = readTheme('[data-theme="dark"]');

const toAlpha = (percent: string) =>
  Math.round(Number(percent) * 2.55)
    .toString(16)
    .padStart(2, "0");

const colors = [...THEME.matchAll(/--color-([\w-]+): (.+);/g)].map(
  ([, name, value]): PaletteColor => {
    const [, variable, percent] = value!.match(/var\((--jasro-[\w-]+)\)(?: (\d+)%)?/)!;
    const alpha = percent ? toAlpha(percent) : "";
    return {
      name: name!,
      variable: percent ? undefined : variable,
      value: { light: light.get(variable!)! + alpha, dark: dark.get(variable!)! + alpha },
    };
  },
);

export const background: Record<ThemeName, string> = {
  light: light.get("--jasro-bg")!,
  dark: dark.get("--jasro-bg")!,
};

export function paletteColor(name: string): PaletteColor {
  const color = colors.find((item) => item.name === name);
  if (!color) throw new Error(`Color "${name}" not found in the theme`);
  return color;
}

/** Чёрная или белая подпись: смотря что лучше видно на этом цвете. */
export function labelOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.179 ? "#000000" : "#ffffff";
}
