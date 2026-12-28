import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SkeletonPage } from "@/pages/docs/skeleton/skeleton-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/skeleton")({
  head: () =>
    seo({
      path: "/docs/components/skeleton",
      title: m.skeleton_meta_title(),
      description: m.skeleton_description(),
    }),
  component: SkeletonPage,
});
