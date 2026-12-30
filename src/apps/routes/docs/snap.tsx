import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { SnapPage } from "@/pages/docs/snap-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/snap")({
  head: () =>
    seo({
      path: "/docs/snap",
      title: m.snap_meta_title(),
      description: m.snap_description(),
    }),
  component: SnapPage,
});
