import { createFileRoute, Outlet } from "@tanstack/react-router";

import { DocsSidebar } from "@/pages/docs/components/docs-sidebar.tsx";
import { WelcomeDialog } from "@/pages/docs/platform/welcome-dialog.tsx";

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
});

function DocsLayout() {
  return (
    <div className="grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <DocsSidebar />
      <Outlet />
      <WelcomeDialog />
    </div>
  );
}
