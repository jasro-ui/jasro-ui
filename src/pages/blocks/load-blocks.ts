import * as lazyBlocks from "@/pages/blocks/lazy-blocks.ts";

const FOLDER = "/packages/ui/components/react/blocks/";
const sources = import.meta.glob<string>("/packages/ui/components/react/blocks/**/*.{ts,tsx}", {
  query: "?raw",
  import: "default",
});

/** Блоки, внутри которых показан ещё один. */
const nested: Record<string, string[]> = {
  header: ["hero-split"],
  "header-center": ["hero-form"],
  "header-groups": ["hero-features"],
  "header-floating": ["hero-image"],
  hero: ["sidebar-01", "stats-01", "chart-01"],
};

/** login-02 → Login02 */
const toName = (id: string) =>
  id.replace(/(?:^|-)(\w)/g, (_, letter: string) =>
    letter.toUpperCase(),
  ) as keyof typeof lazyBlocks;

/** Загружает компоненты до открытия страницы, чтобы на ней не мигало пустое место. */
export async function preloadBlocks(ids: string[]) {
  const all = ids.flatMap((id) => [id, ...(nested[id] ?? [])]);
  await Promise.all(all.map((id) => lazyBlocks[toName(id)].preload()));
}

/** Исходники для вкладки «Код». */
export async function loadCodes(ids: string[]): Promise<Record<string, string>> {
  const codes = await Promise.all(
    ids.map(async (id) => {
      const load = sources[`${FOLDER}${id}.tsx`]!;
      return [id, await load()] as const;
    }),
  );
  return Object.fromEntries(codes);
}

export interface SourceFile {
  /** Путь внутри папки блоков: sidebar-01.tsx или sidebar-01/user-menu.tsx. */
  path: string;
  code: string;
}

const LOCAL_IMPORT = /from "(\.\.?\/[\w./-]+)"/g;

/** Части блока и другие блоки, на которых он собран. Сами компоненты библиотеки сюда не входят. */
function importsOf({ path, code }: SourceFile): string[] {
  return [...code.matchAll(LOCAL_IMPORT)].flatMap(([, specifier]) => {
    const file = new URL(specifier!, `file://${FOLDER}${path}`).pathname;
    const found = [".tsx", ".ts"].map((ending) => file + ending).find((name) => sources[name]);
    return found ? found.slice(FOLDER.length) : [];
  });
}

/** Собран ли блок из нескольких файлов: у него есть части или другой блок внутри. */
export const hasParts = (id: string, code: string) =>
  importsOf({ path: `${id}.tsx`, code }).length > 0;

/** Все файлы блока, он сам первый. */
export async function loadFiles(id: string, code: string): Promise<SourceFile[]> {
  const main = { path: `${id}.tsx`, code };
  const seen = new Set([main.path]);

  const collect = async (file: SourceFile): Promise<SourceFile[]> => {
    const fresh = importsOf(file).filter((path) => !seen.has(path) && seen.add(path));
    const nested = await Promise.all(
      fresh.map(async (path) => collect({ path, code: await sources[FOLDER + path]!() })),
    );
    return [file, ...nested.flat()];
  };

  const [, ...rest] = await collect(main);
  return [main, ...rest.sort((a, b) => a.path.localeCompare(b.path))];
}

/** Так импорты компонентов понятны и тем, кто копирует код руками. */
export function withAlias({ path, code }: SourceFile) {
  // Из блока до компонентов "../button", а из его части в папке "../../button"
  const way = path.includes("/") ? "../../" : "../";
  return code.replace(/"((?:\.\.\/)+)([\w-]+)"/g, (all, up: string, name: string) =>
    up === way ? `"@/components/ui/${name}"` : all,
  );
}
