import { contrast, labelOn, mix } from "@/lib/color.ts";

// oxlint-disable-next-line no-restricted-imports -- тема лежит в библиотеке, алиаса для неё нет
import { THEME } from "../../../packages/ui/src/theme.ts";

type Colors = Record<string, string>;

/** Серые той же яркости, что в обычной теме, но с лёгким оттенком. */
const grays = {
  neutral: { light: {}, dark: {} },
  cool: {
    light: {
      fg: "#0d1117",
      muted: "#5f6772",
      surface: "#f8fafd",
      line: "#dfe2e8",
      border: "#8b939f",
    },
    dark: {
      bg: "#080c12",
      fg: "#eff2f8",
      muted: "#98a1ad",
      surface: "#0f1319",
      line: "#2d343d",
      border: "#616974",
    },
  },
  warm: {
    light: {
      fg: "#14100d",
      muted: "#6b655f",
      surface: "#fbfaf8",
      line: "#e4e2df",
      border: "#97918a",
    },
    dark: {
      bg: "#0e0b08",
      fg: "#f4f2ef",
      muted: "#a59f98",
      surface: "#16120f",
      line: "#37322d",
      border: "#6d6761",
    },
  },
} satisfies Record<string, { light: Colors; dark: Colors }>;

/** Быстрые, обычные и медленные анимации в миллисекундах. */
const speeds = {
  off: [0, 0, 0],
  fast: [80, 130, 200],
  normal: [120, 200, 300],
  slow: [200, 350, 500],
} as const;

export type Gray = keyof typeof grays;
export type Speed = keyof typeof speeds;

export const grayIds = Object.keys(grays) as Gray[];
export const speedIds = Object.keys(speeds) as Speed[];
export const MAX_RADIUS = 20;

export interface Choice {
  /** Цвет вида #2563eb. Без него главный цвет такой же, как цвет текста. */
  color: string | null;
  gray: Gray;
  /** Скругление кнопок в пикселях, остальные считаются из него. */
  radius: number;
  speed: Speed;
}

export const DEFAULT: Choice = { color: null, gray: "neutral", radius: 10, speed: "normal" };

/** Рамка фокуса и кнопка должны быть видны на фоне страницы: по WCAG контраст не меньше 3. */
const VISIBLE = 3;

function visibleOn(background: string, color: string) {
  const target = labelOn(background);
  let share = 0;
  while (contrast(mix(color, target, share), background) < VISIBLE) share += 0.05;
  return mix(color, target, share);
}

/** Переменные, которые отличаются от обычной темы. */
export function buildTheme({ color, gray, radius, speed }: Choice) {
  const [fast, normal, slow] = speeds[speed];

  function colorsOf(theme: "light" | "dark", defaultBg: string): Colors {
    const shades: Colors = grays[gray][theme];
    const primary = color ? visibleOn(shades.bg ?? defaultBg, color) : shades.fg;
    if (!primary) return shades;
    // Без своего цвета подпись остаётся такой, как в обычной теме
    return { ...shades, primary, ...(color && { "primary-fg": labelOn(primary) }) };
  }

  return {
    light: {
      ...colorsOf("light", "#ffffff"),
      radius: `${radius}px`,
      "speed-fast": `${fast}ms`,
      speed: `${normal}ms`,
      "speed-slow": `${slow}ms`,
    } as Colors,
    dark: colorsOf("dark", "#0c0c0c"),
  };
}

const declare = (values: Colors) =>
  Object.entries(values)
    .map(([name, value]) => `--jasro-${name}:${value}`)
    .join(";");

/** Стили, которые меняют тему самого сайта. */
export function toSiteCss(choice: Choice) {
  const { light, dark } = buildTheme(choice);
  return `:root{${declare(light)}}.dark{${declare(dark)}}`;
}

const replaceValues = (css: string, values: Colors) =>
  Object.entries(values).reduce(
    (text, [name, value]) =>
      text.replace(new RegExp(`(--jasro-${name}: )[^;]+`, "g"), (_, start) => start + value),
    css,
  );

/** Весь файл jasro.css для проекта пользователя. */
export function toFile(choice: Choice) {
  const { light, dark } = buildTheme(choice);
  // Сначала идёт светлая тема, а тёмная записана дважды: для кнопки и для настройки системы
  const middle = THEME.indexOf('[data-theme="dark"] {');
  return replaceValues(THEME.slice(0, middle), light) + replaceValues(THEME.slice(middle), dark);
}
