import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { CarouselPage } from "@/pages/docs/carousel/carousel-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/carousel")({
  head: () =>
    seo({
      path: "/docs/components/carousel",
      title: m.carousel_meta_title(),
      description: m.carousel_description(),
    }),
  component: CarouselPage,
});
