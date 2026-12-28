import { Sidebar } from "@/components/sidebar.tsx";
import { getDocsGroups } from "@/pages/docs/docs-pages.ts";
import { m } from "@/paraglide/messages.js";

export function DocsSidebar() {
  return <Sidebar label={m.docs_nav_label()} groups={getDocsGroups()} />;
}
