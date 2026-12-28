import { createFileRoute } from "@tanstack/react-router";

import { BlocksPage } from "@/pages/blocks/blocks-page.tsx";

export const Route = createFileRoute("/blocks")({
  component: BlocksPage,
});
