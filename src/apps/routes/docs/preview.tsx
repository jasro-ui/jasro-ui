import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { PreviewPage } from "@/pages/docs/preview-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/preview")({
  head: () =>
    seo({
      path: "/docs/preview",
      title: m.preview_meta_title(),
      description: m.preview_description(),
    }),
  component: PreviewPage,
});
