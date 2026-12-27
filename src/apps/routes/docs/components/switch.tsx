import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SwitchPage } from "@/pages/docs/switch/switch-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/switch")({
  head: () =>
    seo({
      path: "/docs/components/switch",
      title: m.switch_meta_title(),
      description: m.switch_description(),
    }),
  component: SwitchPage,
});
