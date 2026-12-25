import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { InstallationPage } from "@/pages/docs/installation-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/installation")({
  head: () =>
    seo({
      path: "/docs/installation",
      title: m.install_meta_title(),
      description: m.install_description(),
    }),
  component: InstallationPage,
});
