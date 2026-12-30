import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { TagsInputPage } from "@/pages/docs/tags-input/tags-input-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/tags-input")({
  head: () =>
    seo({
      path: "/docs/components/tags-input",
      title: m.tags_input_meta_title(),
      description: m.tags_input_description(),
    }),
  component: TagsInputPage,
});
