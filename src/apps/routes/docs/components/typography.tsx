import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { TypographyPage } from "@/pages/docs/typography/typography-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/typography")({
  head: () =>
    seo({
      path: "/docs/components/typography",
      title: m.typography_meta_title(),
      description: m.typography_description(),
    }),
  component: TypographyPage,
});
