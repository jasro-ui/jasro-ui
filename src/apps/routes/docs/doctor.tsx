import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { DoctorPage } from "@/pages/docs/doctor-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/doctor")({
  head: () =>
    seo({
      path: "/docs/doctor",
      title: m.doctor_meta_title(),
      description: m.doctor_description(),
    }),
  component: DoctorPage,
});
