import { useSyncExternalStore } from "react";

/** Как запустить пакет без установки в каждом менеджере. */
const runners = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx",
};

export type PackageManager = keyof typeof runners;

export const packageManagers = Object.keys(runners) as PackageManager[];

const KEY = "package-manager";
const DEFAULT: PackageManager = "npm";
const listeners = new Set<() => void>();
let current: PackageManager | undefined;

function load(): PackageManager {
  try {
    const saved = localStorage.getItem(KEY);
    return packageManagers.find((name) => name === saved) ?? DEFAULT;
  } catch {
    return DEFAULT;
  }
}

const read = () => (current ??= load());

function change(manager: PackageManager) {
  current = manager;
  try {
    localStorage.setItem(KEY, manager);
  } catch {
    // хранилище закрыто настройками браузера: выбор останется до перезагрузки страницы
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** С @latest, иначе npx может взять из кэша старую версию без новых блоков. */
export const commandFor = (manager: PackageManager, args: string) =>
  `${runners[manager]} jasro-ui@latest ${args}`;

/** Выбранный менеджер пакетов: общий для всех команд сайта, сохраняется в браузере. */
export function usePackageManager() {
  const manager = useSyncExternalStore(subscribe, read, () => DEFAULT);
  return [manager, change] as const;
}
