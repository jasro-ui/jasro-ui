import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ContextMenuPage } from "@/pages/docs/context-menu/context-menu-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/context-menu")({
  head: () =>
    seo({
      path: "/docs/components/context-menu",
      title: m.context_menu_meta_title(),
      description: m.context_menu_description(),
    }),
  component: ContextMenuPage,
});
