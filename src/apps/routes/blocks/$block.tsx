import { createFileRoute, notFound } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { BlockPage } from "@/pages/blocks/block-page.tsx";
import { findBlock } from "@/pages/blocks/blocks-list.ts";

export const Route = createFileRoute("/blocks/$block")({
  beforeLoad: ({ params }) => {
    if (!findBlock(params.block)) throw notFound();
  },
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
  return <BlockPage id={Route.useParams().block} />;
}
