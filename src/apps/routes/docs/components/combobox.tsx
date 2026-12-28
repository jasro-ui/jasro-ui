import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ComboboxPage } from "@/pages/docs/combobox/combobox-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/combobox")({
  head: () =>
    seo({
      path: "/docs/components/combobox",
      title: m.combobox_meta_title(),
      description: m.combobox_description(),
    }),
  component: ComboboxPage,
});
