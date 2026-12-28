import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { TablePage } from "@/pages/docs/table/table-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/table")({
  head: () =>
    seo({
      path: "/docs/components/table",
      title: m.table_meta_title(),
      description: m.table_description(),
    }),
  component: TablePage,
});
