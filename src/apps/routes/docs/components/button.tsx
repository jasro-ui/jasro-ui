import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ButtonPage } from "@/pages/docs/button/button-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/button")({
  head: () =>
    seo({
      path: "/docs/components/button",
      title: m.button_meta_title(),
      description: m.button_description(),
    }),
  component: ButtonPage,
});
