import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ScrollAreaPage } from "@/pages/docs/scroll-area/scroll-area-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/scroll-area")({
  head: () =>
    seo({
      path: "/docs/components/scroll-area",
      title: m.scroll_area_meta_title(),
      description: m.scroll_area_description(),
    }),
  component: ScrollAreaPage,
});
