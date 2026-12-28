import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { HoverCardPage } from "@/pages/docs/hover-card/hover-card-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/hover-card")({
  head: () =>
    seo({
      path: "/docs/components/hover-card",
      title: m.hover_card_meta_title(),
      description: m.hover_card_description(),
    }),
  component: HoverCardPage,
});
