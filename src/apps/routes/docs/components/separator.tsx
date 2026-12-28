import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SeparatorPage } from "@/pages/docs/separator/separator-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/separator")({
  head: () =>
    seo({
      path: "/docs/components/separator",
      title: m.separator_meta_title(),
      description: m.separator_description(),
    }),
  component: SeparatorPage,
});
