"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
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
import { Icon } from "./sidebar-03/icon";
import { PageMenu } from "./sidebar-03/page-menu";
import { StorageCard } from "./sidebar-03/storage-card";

/** A sidebar that floats above the page as a card, with the space that is left at the bottom. */
export function Sidebar03({ className, children, ...props }: SidebarLayoutProps) {
  // Take it from your router.
  const [page, setPage] = useState("Files");

  return (
    <SidebarLayout
      className={twMerge("h-dvh min-h-0 overflow-hidden", className)}
      {...props}
    >
      <Sidebar
        label="Files"
        className="my-3 ml-3 rounded-(--jasro-radius-xl) border border-line bg-surface shadow-lg shadow-black/5"
      >
        <SidebarHeader>
          <SidebarItem href="#" icon={<Icon path="M8 1.75 14.25 8 8 14.25 1.75 8Z" />}>
            Acme Drive
          </SidebarItem>
        </SidebarHeader>
        <PageMenu page={page} onSelect={setPage} />
        {/* There is no room for it next to the icons. */}
        <SidebarFooter className="group-data-[collapsed=true]/sidebar:hidden">
          <StorageCard />
        </SidebarFooter>
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 bg-bg px-3 @3xl:px-4">
          <SidebarTrigger />
          <Heading size={4} className="truncate">
            {page}
          </Heading>
        </header>
        <main className="flex min-w-0 flex-1 shrink-0 basis-auto flex-col gap-4 p-4 @3xl:p-6">{children}</main>
      </div>
    </SidebarLayout>
  );
}
