import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { BetaPage } from "@/pages/docs/beta/beta-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/beta")({
  head: () =>
    seo({
      path: "/docs/components/beta",
      title: m.beta_meta_title(),
      description: m.beta_description(),
    }),
  component: BetaPage,
});
