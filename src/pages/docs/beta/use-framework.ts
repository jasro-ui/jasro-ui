import { useSyncExternalStore } from "react";

import {
  type Framework,
  frameworks,
  type Platform,
  platformOf,
} from "@/pages/docs/beta/frameworks.ts";

const KEY = "framework";
const listeners = new Set<() => void>();
let current: Framework | undefined;

function load(key: string) {
  try {
    const saved = localStorage.getItem(key);
    return frameworks.find((framework) => framework === saved);
  } catch {
    // хранилище закрыто настройками браузера
    return undefined;
  }
}

const read = (): Framework => (current ??= load(KEY) ?? "React");

const platformKey = (platform: Platform) => `${KEY}:${platform.id}`;

function setFramework(framework: Framework) {
  current = framework;
  try {
    localStorage.setItem(KEY, framework);
    localStorage.setItem(platformKey(platformOf(framework)), framework);
  } catch {
    // выбор останется до перезагрузки страницы
  }
  listeners.forEach((listener) => listener());
}

/** Включает платформу и язык, который человек выбирал на ней в прошлый раз. */
export function setPlatform(platform: Platform) {
  setFramework(load(platformKey(platform)) ?? platform.frameworks[0]);
}

const ASKED_KEY = `${KEY}:asked`;

/** Спрашивали ли уже о платформе. Если запомнить ответ негде, окно не показываем. */
export function wasAsked() {
  try {
    return localStorage.getItem(ASKED_KEY) !== null;
  } catch {
    return true;
  }
}

export function markAsked() {
  try {
    localStorage.setItem(ASKED_KEY, "1");
  } catch {
    // запомнить негде, но и окно в таком браузере не появится
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Выбранный язык или фреймворк: общий для шапки и всех примеров, сохраняется в браузере. */
export function useFramework() {
  const framework = useSyncExternalStore(subscribe, read, (): Framework => "React");
  return [framework, setFramework] as const;
}
