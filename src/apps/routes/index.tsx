import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { HomePage } from "@/pages/home/home-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      path: "/",
      title: m.home_meta_title(),
      description: m.home_description(),
    }),
  component: HomePage,
});
