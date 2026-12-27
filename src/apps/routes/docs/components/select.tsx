import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SelectPage } from "@/pages/docs/select/select-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/select")({
  head: () =>
    seo({
      path: "/docs/components/select",
      title: m.select_meta_title(),
      description: m.select_description(),
    }),
  component: SelectPage,
});
