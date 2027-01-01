"use client";

import { useState } from "react";
import { Input } from "../../input";
import { SidebarContent, SidebarGroup, SidebarItem } from "../../sidebar";
import { history } from "./history";

// Chats have no icons, so in a folded sidebar the list is not needed.
export function ChatList({ chat, onSelect }: { chat: string; onSelect: (chat: string) => void }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const found = history
    .map(({ title, chats }) => ({
      title,
      chats: chats.filter((name) => name.toLowerCase().includes(search)),
    }))
    .filter(({ chats }) => chats.length > 0);

  return (
    <>
      <div className="px-3 pt-1 group-data-[collapsed=true]/sidebar:hidden">
        <Input
          type="search"
          aria-label="Search in chats"
          placeholder="Search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <SidebarContent
        aria-label="Chats"
        className="group-data-[collapsed=true]/sidebar:hidden"
      >
        {found.map(({ title, chats }) => (
          <SidebarGroup key={title} title={title}>
            {chats.map((name) => (
              <SidebarItem
                key={name}
                href={`#${name.toLowerCase().replaceAll(" ", "-")}`}
                current={name === chat}
                onClick={() => onSelect(name)}
              >
                {name}
              </SidebarItem>
            ))}
          </SidebarGroup>
        ))}
        {found.length === 0 && (
          <p className="py-6 text-center text-sm text-muted">Nothing found</p>
        )}
      </SidebarContent>
    </>
  );
}
