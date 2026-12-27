import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { TextareaPage } from "@/pages/docs/textarea/textarea-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/textarea")({
  head: () =>
    seo({
      path: "/docs/components/textarea",
      title: m.textarea_meta_title(),
      description: m.textarea_description(),
    }),
  component: TextareaPage,
});
