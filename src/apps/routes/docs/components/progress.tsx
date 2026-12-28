import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ProgressPage } from "@/pages/docs/progress/progress-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/progress")({
  head: () =>
    seo({
      path: "/docs/components/progress",
      title: m.progress_meta_title(),
      description: m.progress_description(),
    }),
  component: ProgressPage,
});
