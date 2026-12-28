import { useSyncExternalStore } from "react";

import { type Choice, DEFAULT, grayIds, MAX_RADIUS, speedIds } from "@/pages/themes/build-theme.ts";

const KEY = "theme-builder";
const listeners = new Set<() => void>();
let current: Choice | undefined;

export const isHex = (text: unknown): text is string =>
  typeof text === "string" && /^#[\da-f]{6}$/i.test(text);

/** Запись могла испортиться или остаться от старой версии: берём только понятные значения. */
function load(): Choice {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    const { radius } = saved;
    return {
      color: isHex(saved.color) ? saved.color : DEFAULT.color,
      gray: grayIds.includes(saved.gray) ? saved.gray : DEFAULT.gray,
      radius:
        Number.isInteger(radius) && radius >= 0 && radius <= MAX_RADIUS ? radius : DEFAULT.radius,
      speed: speedIds.includes(saved.speed) ? saved.speed : DEFAULT.speed,
    };
  } catch {
    return DEFAULT;
  }
}

const read = () => (current ??= load());

function change(changes: Partial<Choice>) {
  current = { ...read(), ...changes };
  try {
    localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    // хранилище закрыто настройками браузера: выбор останется до перезагрузки страницы
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Выбор в конструкторе темы. Сохраняется в браузере. */
export function useChoice() {
  const choice = useSyncExternalStore(subscribe, read, () => DEFAULT);
  return [choice, change] as const;
}
