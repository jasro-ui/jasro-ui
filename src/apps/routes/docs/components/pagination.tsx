import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { PaginationPage } from "@/pages/docs/pagination/pagination-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/pagination")({
  head: () =>
    seo({
      path: "/docs/components/pagination",
      title: m.pagination_meta_title(),
      description: m.pagination_description(),
    }),
  component: PaginationPage,
});
