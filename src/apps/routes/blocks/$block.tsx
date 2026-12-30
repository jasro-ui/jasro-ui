import { createFileRoute, notFound } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { BlockPage } from "@/pages/blocks/block-page.tsx";
import { findBlock } from "@/pages/blocks/blocks-list.ts";
import { loadCodes, preloadBlocks } from "@/pages/blocks/load-blocks.ts";

export const Route = createFileRoute("/blocks/$block")({
  beforeLoad: ({ params }) => {
    if (!findBlock(params.block)) throw notFound();
  },
  loader: async ({ params }) => {
    const { id, variants } = findBlock(params.block)!;
    const ids = variants?.map((variant) => variant.id) ?? [id];
    const [codes] = await Promise.all([loadCodes(ids), preloadBlocks(ids)]);
    return codes;
  },
  // Исходники не меняются: при возврате на страницу не загружаем их снова
  staleTime: Infinity,
  head: ({ params }) => {
    const block = findBlock(params.block);
    if (!block) return {};
    return seo({
      path: `/blocks/${block.id}`,
      title: `${block.title} — Jasro`,
      description: block.description,
    });
  },
  component: BlockRoute,
});

function BlockRoute() {
  return <BlockPage id={Route.useParams().block} codes={Route.useLoaderData()} />;
}
