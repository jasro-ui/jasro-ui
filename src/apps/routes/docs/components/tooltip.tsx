import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { TooltipPage } from "@/pages/docs/tooltip/tooltip-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/tooltip")({
  head: () =>
    seo({
      path: "/docs/components/tooltip",
      title: m.tooltip_meta_title(),
      description: m.tooltip_description(),
    }),
  component: TooltipPage,
});
