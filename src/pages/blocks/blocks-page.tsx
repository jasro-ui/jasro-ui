import { Outlet } from "@tanstack/react-router";

import { Sidebar } from "@/components/sidebar.tsx";
import { getBlockGroups } from "@/pages/blocks/blocks-list.ts";
import { m } from "@/paraglide/messages.js";

/** Раздел «Блоки»: слева список, справа открытый блок. */
export function BlocksPage() {
  const groups = getBlockGroups().map(({ title, items }) => ({
    title,
    items: items.map((block) => ({
      title: block.title,
      to: "/blocks/$block" as const,
      params: { block: block.id },
    })),
  }));

  return (
    <div className="grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <Sidebar label={m.nav_blocks()} groups={groups} />
      <Outlet />
    </div>
  );
}
