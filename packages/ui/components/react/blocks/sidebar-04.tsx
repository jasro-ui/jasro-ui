"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  type SidebarLayoutProps,
  SidebarTrigger,
} from "../sidebar";
import { Heading } from "../typography";
import { ChatList } from "./sidebar-04/chat-list";
import { history } from "./sidebar-04/history";
import { Icon } from "./sidebar-04/icon";

const NEW = "New chat";

/** The history of chats by days, with a search in it. Folded, it keeps only the main buttons. */
export function Sidebar04({ className, children, ...props }: SidebarLayoutProps) {
  // Take it from your router.
  const [chat, setChat] = useState(history[0]!.chats[0]!);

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
        <ChatList chat={chat} onSelect={setChat} />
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
