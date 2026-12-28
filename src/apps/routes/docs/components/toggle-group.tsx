import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ToggleGroupPage } from "@/pages/docs/toggle-group/toggle-group-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/toggle-group")({
  head: () =>
    seo({
      path: "/docs/components/toggle-group",
      title: m.toggle_group_meta_title(),
      description: m.toggle_group_description(),
    }),
  component: ToggleGroupPage,
});
