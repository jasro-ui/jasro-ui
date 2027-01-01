"use client";

import { type ReactNode, useState } from "react";
import { SidebarContent, SidebarHeader, SidebarItem, useSidebar } from "../../sidebar";
import { Comments } from "./comments";
import { comments, files } from "./data";
import { Files } from "./files";
import { History } from "./history";
import { Icon } from "./icon";

type Tab = "Comments" | "Files" | "History";

export function Details({ onComment }: { onComment?: (text: string) => void }) {
  const { setOpen } = useSidebar();
  const [tab, setTab] = useState<Tab>("Comments");
  const [added, setAdded] = useState(comments);

  function add(text: string) {
    setAdded((all) => [...all, { id: all.length + 1, name: "Aziza Karimova", time: "Now", text }]);
    onComment?.(text);
  }

  const tabs: { title: Tab; icon: string; badge?: number; content: ReactNode }[] = [
    {
      title: "Comments",
      icon: "M2.5 3h11v8h-6L4.5 13.5V11h-2Z",
      badge: added.length,
      content: <Comments items={added} onAdd={add} />,
    },
    {
      title: "Files",
      icon: "M4 2h5l3 3v9H4ZM9 2v3h3",
      badge: files.length,
      content: <Files />,
    },
    {
      title: "History",
      icon: "M8 13.75a5.75 5.75 0 1 0 0-11.5 5.75 5.75 0 0 0 0 11.5ZM8 5v3l2 1.5",
      content: <History />,
    },
  ];

  return (
    <>
      <SidebarHeader>
        {tabs.map(({ title, icon, badge }) => (
          <SidebarItem
            key={title}
            icon={<Icon path={icon} />}
            badge={badge}
            aria-expanded={title === tab}
            onClick={() => {
              setTab(title);
              setOpen(true);
            }}
            className="aria-expanded:bg-soft aria-expanded:text-fg"
          >
            {title}
          </SidebarItem>
        ))}
      </SidebarHeader>
      {/* A fixed width: while the sidebar folds, the text does not jump to new lines. */}
      <SidebarContent
        aria-label={tab}
        className="mt-1 w-72 border-t border-line px-5 pt-4 group-data-[collapsed=true]/sidebar:hidden"
      >
        {tabs.find(({ title }) => title === tab)!.content}
      </SidebarContent>
    </>
  );
}
