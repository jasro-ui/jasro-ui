import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ChartPage } from "@/pages/docs/chart/chart-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/chart")({
  head: () =>
    seo({
      path: "/docs/components/chart",
      title: m.chart_meta_title(),
      description: m.chart_description(),
    }),
  component: ChartPage,
});
