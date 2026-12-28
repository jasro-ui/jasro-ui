import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { AccordionPage } from "@/pages/docs/accordion/accordion-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/accordion")({
  head: () =>
    seo({
      path: "/docs/components/accordion",
      title: m.accordion_meta_title(),
      description: m.accordion_description(),
    }),
  component: AccordionPage,
});
