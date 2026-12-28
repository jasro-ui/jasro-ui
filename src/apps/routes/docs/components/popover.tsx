import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { PopoverPage } from "@/pages/docs/popover/popover-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/popover")({
  head: () =>
    seo({
      path: "/docs/components/popover",
      title: m.popover_meta_title(),
      description: m.popover_description(),
    }),
  component: PopoverPage,
});
