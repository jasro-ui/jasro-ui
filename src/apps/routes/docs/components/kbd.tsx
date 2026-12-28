import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { KbdPage } from "@/pages/docs/kbd/kbd-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/kbd")({
  head: () =>
    seo({
      path: "/docs/components/kbd",
      title: m.kbd_meta_title(),
      description: m.kbd_description(),
    }),
  component: KbdPage,
});
