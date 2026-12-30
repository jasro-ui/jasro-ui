import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { RatingPage } from "@/pages/docs/rating/rating-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/rating")({
  head: () =>
    seo({
      path: "/docs/components/rating",
      title: m.rating_meta_title(),
      description: m.rating_description(),
    }),
  component: RatingPage,
});
