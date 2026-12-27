import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { LabelPage } from "@/pages/docs/label/label-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/label")({
  head: () =>
    seo({
      path: "/docs/components/label",
      title: m.label_meta_title(),
      description: m.label_description(),
    }),
  component: LabelPage,
});
