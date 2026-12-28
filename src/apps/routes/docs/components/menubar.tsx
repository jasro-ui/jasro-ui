import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { MenubarPage } from "@/pages/docs/menubar/menubar-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/menubar")({
  head: () =>
    seo({
      path: "/docs/components/menubar",
      title: m.menubar_meta_title(),
      description: m.menubar_description(),
    }),
  component: MenubarPage,
});
