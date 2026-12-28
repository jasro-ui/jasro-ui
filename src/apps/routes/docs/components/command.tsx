import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { CommandPage } from "@/pages/docs/command/command-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/command")({
  head: () =>
    seo({
      path: "/docs/components/command",
      title: m.command_meta_title(),
      description: m.command_description(),
    }),
  component: CommandPage,
});
