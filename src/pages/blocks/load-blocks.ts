import * as lazyBlocks from "@/pages/blocks/lazy-blocks.ts";

const sources = import.meta.glob<string>("/packages/ui/components/react/blocks/*.tsx", {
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
      const load = sources[`/packages/ui/components/react/blocks/${id}.tsx`]!;
      return [id, await load()] as const;
    }),
  );
  return Object.fromEntries(codes);
}
