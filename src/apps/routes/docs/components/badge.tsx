import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { BadgePage } from "@/pages/docs/badge/badge-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/badge")({
  head: () =>
    seo({
      path: "/docs/components/badge",
      title: m.badge_meta_title(),
      description: m.badge_description(),
    }),
  component: BadgePage,
});
