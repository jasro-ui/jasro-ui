import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { ThemesPage } from "@/pages/themes/themes-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/themes")({
  head: () =>
    seo({
      path: "/themes",
      title: `${m.themes_title()} — Jasro`,
      description: m.themes_description(),
    }),
  component: ThemesPage,
});
