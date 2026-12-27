import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ToastPage } from "@/pages/docs/toast/toast-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/toast")({
  head: () =>
    seo({
      path: "/docs/components/toast",
      title: m.toast_meta_title(),
      description: m.toast_description(),
    }),
  component: ToastPage,
});
