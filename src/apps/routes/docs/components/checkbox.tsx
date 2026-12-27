import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { CheckboxPage } from "@/pages/docs/checkbox/checkbox-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/checkbox")({
  head: () =>
    seo({
      path: "/docs/components/checkbox",
      title: m.checkbox_meta_title(),
      description: m.checkbox_description(),
    }),
  component: CheckboxPage,
});
