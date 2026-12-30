import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SidebarPage } from "@/pages/docs/sidebar/sidebar-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/sidebar")({
  head: () =>
    seo({
      path: "/docs/components/sidebar",
      title: m.sidebar_meta_title(),
      description: m.sidebar_description(),
    }),
  component: SidebarPage,
});
