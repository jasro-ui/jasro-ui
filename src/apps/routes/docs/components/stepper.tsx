import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { StepperPage } from "@/pages/docs/stepper/stepper-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/stepper")({
  head: () =>
    seo({
      path: "/docs/components/stepper",
      title: m.stepper_meta_title(),
      description: m.stepper_description(),
    }),
  component: StepperPage,
});
