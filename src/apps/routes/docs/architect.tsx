import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ArchitectPage } from "@/pages/docs/architect-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/architect")({
  head: () =>
    seo({
      path: "/docs/architect",
      title: m.architect_meta_title(),
      description: m.architect_description(),
    }),
  component: ArchitectPage,
});
