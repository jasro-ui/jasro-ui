import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { InputOTPPage } from "@/pages/docs/input-otp/input-otp-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/input-otp")({
  head: () =>
    seo({
      path: "/docs/components/input-otp",
      title: m.input_otp_meta_title(),
      description: m.input_otp_description(),
    }),
  component: InputOTPPage,
});
