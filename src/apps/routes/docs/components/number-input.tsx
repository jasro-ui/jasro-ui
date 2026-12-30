import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { NumberInputPage } from "@/pages/docs/number-input/number-input-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/number-input")({
  head: () =>
    seo({
      path: "/docs/components/number-input",
      title: m.number_input_meta_title(),
      description: m.number_input_description(),
    }),
  component: NumberInputPage,
});
