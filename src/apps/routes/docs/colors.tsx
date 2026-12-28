import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ColorsPage } from "@/pages/docs/colors/colors-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/colors")({
  head: () =>
    seo({
      path: "/docs/colors",
      title: m.colors_meta_title(),
      description: m.colors_description(),
    }),
  component: ColorsPage,
});
