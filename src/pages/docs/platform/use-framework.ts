import { useSyncExternalStore } from "react";

import {
  type Framework,
  frameworks,
  type Platform,
  platformOf,
  platforms,
} from "@/pages/docs/platform/frameworks.ts";

/** Весь выбор лежит в одной записи: текущая платформа и последний фреймворк на каждой из них. */
type Choice = { platform: Platform["id"] } & Partial<Record<Platform["id"], Framework>>;

const KEY = "framework";
const DEFAULT: Choice = { platform: "web", web: "React" };
const listeners = new Set<() => void>();
let current: Choice | undefined;
let chosen = false;

/** Нет записи или она испорчена: значит, человек ещё не выбирал. */
function load(): Choice | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return frameworks.includes(saved?.[saved?.platform]) ? saved : undefined;
  } catch {
    return undefined;
  }
}

function save(choice: Choice) {
  current = choice;
  chosen = true;
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // хранилище закрыто настройками браузера: выбор останется до перезагрузки страницы
  }
  listeners.forEach((listener) => listener());
}

const read = (): Choice => (current ??= load() ?? DEFAULT);

const frameworkIn = (choice: Choice, { id, frameworks: names }: Platform): Framework =>
  names.find((name) => name === choice[id]) ?? names[0];

const readFramework = () => {
  const choice = read();
  return frameworkIn(
    choice,
    platforms.find(({ id }) => id === choice.platform)!,
  );
};

function setFramework(framework: Framework) {
  const { id } = platformOf(framework);
  save({ ...read(), platform: id, [id]: framework });
}

/** Включает платформу и язык, который человек выбирал на ней в прошлый раз. */
export function setPlatform(platform: Platform) {
  setFramework(frameworkIn(read(), platform));
}

const hasChoice = () => (chosen ||= load() !== undefined);

/** Запоминает текущий выбор, чтобы больше о нём не спрашивать. */
export const keepChoice = () => save(read());

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Выбирал ли человек платформу. На сервере это неизвестно, поэтому там считаем, что да. */
export const useHasChoice = () => useSyncExternalStore(subscribe, hasChoice, () => true);

/** Выбранный язык или фреймворк: общий для шапки и всех примеров, сохраняется в браузере. */
export function useFramework() {
  const framework = useSyncExternalStore(subscribe, readFramework, (): Framework => "React");
  return [framework, setFramework] as const;
}
