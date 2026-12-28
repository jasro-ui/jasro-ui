import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SheetPage } from "@/pages/docs/sheet/sheet-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/sheet")({
  head: () =>
    seo({
      path: "/docs/components/sheet",
      title: m.sheet_meta_title(),
      description: m.sheet_description(),
    }),
  component: SheetPage,
});
