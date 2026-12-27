import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { CardPage } from "@/pages/docs/card/card-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/card")({
  head: () =>
    seo({
      path: "/docs/components/card",
      title: m.card_meta_title(),
      description: m.card_description(),
    }),
  component: CardPage,
});
