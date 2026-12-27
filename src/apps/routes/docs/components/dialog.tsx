import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { DialogPage } from "@/pages/docs/dialog/dialog-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/dialog")({
  head: () =>
    seo({
      path: "/docs/components/dialog",
      title: m.dialog_meta_title(),
      description: m.dialog_description(),
    }),
  component: DialogPage,
});
