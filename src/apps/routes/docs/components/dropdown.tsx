import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { DropdownPage } from "@/pages/docs/dropdown/dropdown-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/dropdown")({
  head: () =>
    seo({
      path: "/docs/components/dropdown",
      title: m.dropdown_meta_title(),
      description: m.dropdown_description(),
    }),
  component: DropdownPage,
});
