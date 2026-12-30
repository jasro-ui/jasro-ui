import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { InspectPage } from "@/pages/docs/inspect-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/inspect")({
  head: () =>
    seo({
      path: "/docs/inspect",
      title: m.inspect_meta_title(),
      description: m.inspect_description(),
    }),
  component: InspectPage,
});
