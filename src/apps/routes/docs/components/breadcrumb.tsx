import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { BreadcrumbPage } from "@/pages/docs/breadcrumb/breadcrumb-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/breadcrumb")({
  head: () =>
    seo({
      path: "/docs/components/breadcrumb",
      title: m.breadcrumb_meta_title(),
      description: m.breadcrumb_description(),
    }),
  component: BreadcrumbPage,
});
