import { createFileRoute } from "@tanstack/react-router";

import { seo } from "@/lib/seo.ts";
import { FileUploadPage } from "@/pages/docs/file-upload/file-upload-page.tsx";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/docs/components/file-upload")({
  head: () =>
    seo({
      path: "/docs/components/file-upload",
      title: m.file_upload_meta_title(),
      description: m.file_upload_description(),
    }),
  component: FileUploadPage,
});
