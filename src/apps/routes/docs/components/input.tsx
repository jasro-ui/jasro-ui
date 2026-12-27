import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { InputPage } from "@/pages/docs/input/input-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/input")({
  head: () =>
    seo({
      path: "/docs/components/input",
      title: m.input_meta_title(),
      description: m.input_description(),
    }),
  component: InputPage,
});
