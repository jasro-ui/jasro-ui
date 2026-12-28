import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { AlertPage } from "@/pages/docs/alert/alert-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/alert")({
  head: () =>
    seo({
      path: "/docs/components/alert",
      title: m.alert_meta_title(),
      description: m.alert_description(),
    }),
  component: AlertPage,
});
