import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { McpPage } from "@/pages/docs/mcp-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/mcp")({
  head: () =>
    seo({
      path: "/docs/mcp",
      title: m.mcp_meta_title(),
      description: m.mcp_description(),
    }),
  component: McpPage,
});
