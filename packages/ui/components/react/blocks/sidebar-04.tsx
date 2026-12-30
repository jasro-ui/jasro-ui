"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Input } from "../input";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  type SidebarLayoutProps,
  SidebarTrigger,
} from "../sidebar";
import { Heading } from "../typography";

// An example: put your own chats here.
const history = [
  { title: "Today", chats: ["Plan for the spring sale", "Letter to a supplier"] },
  { title: "Yesterday", chats: ["Ideas for the home page", "Why is the search slow", "Names for a lamp"] },
  { title: "Last week", chats: ["Recipe for a team lunch", "Return rules", "Photos of the new shelf"] },
];

const NEW = "New chat";

/** The history of chats by days, with a search in it. Folded, it keeps only the main buttons. */
export function Sidebar04({ className, children, ...props }: SidebarLayoutProps) {
  // Take it from your router.
  const [chat, setChat] = useState(history[0]!.chats[0]!);
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const found = history
    .map(({ title, chats }) => ({
      title,
      chats: chats.filter((name) => name.toLowerCase().includes(search)),
    }))
    .filter(({ chats }) => chats.length > 0);

  return (
    <SidebarLayout
      className={twMerge("h-dvh min-h-0 overflow-hidden", className)}
      {...props}
    >
      <Sidebar label="Chats">
        <SidebarHeader>
          <SidebarItem
            icon={<Icon path="M8 13.5h5.5M10.5 2.75l2.75 2.75L6 12.75l-3.5.75.75-3.5Z" />}
            current={chat === NEW}
            onClick={() => setChat(NEW)}
          >
            {NEW}
          </SidebarItem>
          <SidebarItem href="#files" icon={<Icon path="M2 3.5h4l1.5 2H14v7.5H2Z" />}>
            Files
          </SidebarItem>
        </SidebarHeader>
        {/* Chats have no icons, so in a folded sidebar the list is not needed. */}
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
                  onClick={() => setChat(name)}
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
        <SidebarFooter>
          <SidebarItem icon={<Avatar name="Aziza Karimova" size="xs" />}>Aziza Karimova</SidebarItem>
        </SidebarFooter>
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 bg-bg px-3 @3xl:px-4">
          <SidebarTrigger />
          <Heading size={4} className="truncate">
            {chat}
          </Heading>
        </header>
        <main className="flex min-w-0 flex-1 shrink-0 basis-auto flex-col gap-4 p-4 @3xl:p-6">{children}</main>
      </div>
    </SidebarLayout>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
