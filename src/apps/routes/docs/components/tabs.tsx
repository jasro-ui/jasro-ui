import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { TabsPage } from "@/pages/docs/tabs/tabs-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/tabs")({
  head: () =>
    seo({
      path: "/docs/components/tabs",
      title: m.tabs_meta_title(),
      description: m.tabs_description(),
    }),
  component: TabsPage,
});
