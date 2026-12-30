import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { UpdatePage } from "@/pages/docs/update-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/update")({
  head: () =>
    seo({
      path: "/docs/update",
      title: m.update_meta_title(),
      description: m.update_description(),
    }),
  component: UpdatePage,
});
