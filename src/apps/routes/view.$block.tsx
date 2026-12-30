import { createFileRoute, notFound } from "@tanstack/react-router";

import { BlockView } from "@/pages/blocks/block-view.tsx";
import { findPageOf } from "@/pages/blocks/blocks-list.ts";
import { preloadBlocks } from "@/pages/blocks/load-blocks.ts";

export const Route = createFileRoute("/view/$block")({
  beforeLoad: ({ params }) => {
    if (!findPageOf(params.block)) throw notFound();
  },
  loader: ({ params }) => preloadBlocks([params.block]),
  staleTime: Infinity,
  head: ({ params }) => ({
    meta: [
      { title: `${findPageOf(params.block)?.title} — Jasro` },
      // В поиске нужна страница блока с описанием, а не голый пример
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ViewRoute,
});

function ViewRoute() {
  return <BlockView id={Route.useParams().block} />;
}
