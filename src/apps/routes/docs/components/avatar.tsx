import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { AvatarPage } from "@/pages/docs/avatar/avatar-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/avatar")({
  head: () =>
    seo({
      path: "/docs/components/avatar",
      title: m.avatar_meta_title(),
      description: m.avatar_description(),
    }),
  component: AvatarPage,
});
