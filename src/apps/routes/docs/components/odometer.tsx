import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { OdometerPage } from "@/pages/docs/odometer/odometer-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/odometer")({
  head: () =>
    seo({
      path: "/docs/components/odometer",
      title: m.odometer_meta_title(),
      description: m.odometer_description(),
    }),
  component: OdometerPage,
});
