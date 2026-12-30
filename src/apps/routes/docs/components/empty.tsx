import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { EmptyPage } from "@/pages/docs/empty/empty-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/empty")({
  head: () =>
    seo({
      path: "/docs/components/empty",
      title: m.empty_meta_title(),
      description: m.empty_description(),
    }),
  component: EmptyPage,
});
