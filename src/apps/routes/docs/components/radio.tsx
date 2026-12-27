import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { RadioPage } from "@/pages/docs/radio/radio-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/radio")({
  head: () =>
    seo({
      path: "/docs/components/radio",
      title: m.radio_meta_title(),
      description: m.radio_description(),
    }),
  component: RadioPage,
});
