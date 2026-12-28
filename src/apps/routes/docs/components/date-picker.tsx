import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { DatePickerPage } from "@/pages/docs/date-picker/date-picker-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/date-picker")({
  head: () =>
    seo({
      path: "/docs/components/date-picker",
      title: m.date_picker_meta_title(),
      description: m.date_picker_description(),
    }),
  component: DatePickerPage,
});
