import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SliderPage } from "@/pages/docs/slider/slider-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/slider")({
  head: () =>
    seo({
      path: "/docs/components/slider",
      title: m.slider_meta_title(),
      description: m.slider_description(),
    }),
  component: SliderPage,
});
