"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Sidebar, SidebarLayout, type SidebarLayoutProps, SidebarTrigger } from "../sidebar";
import { Heading } from "../typography";
import { PageMenu } from "./sidebar-02/page-menu";
import { SectionRail } from "./sidebar-02/section-rail";
import { sections } from "./sidebar-02/sections";

/** Two levels: sections as icons at the edge, and the pages of the open one next to them. */
export function Sidebar02({ className, children, ...props }: SidebarLayoutProps) {
  // Take both from your router.
  const [section, setSection] = useState(sections[0]!);
  const [page, setPage] = useState("Overview");

  return (
    <SidebarLayout
      className={twMerge("h-dvh min-h-0 overflow-hidden", className)}
      {...props}
    >
      <Sidebar label={section.title} className="w-74">
        <div className="-my-3 flex min-h-0 flex-1">
          <SectionRail
            current={section}
            onSelect={(next) => {
              setSection(next);
              setPage(next.groups[0]!.pages[0]!);
            }}
          />
          <PageMenu section={section} page={page} onSelect={setPage} />
        </div>
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 bg-bg px-3 @3xl:px-4">
          {/* The menu does not fold here: the button is only for a phone. */}
          <SidebarTrigger className="@lg/sidebar:hidden" />
          <Heading size={4} className="truncate">
            {page}
          </Heading>
        </header>
        <main className="flex min-w-0 flex-1 shrink-0 basis-auto flex-col gap-4 p-4 @3xl:p-6">{children}</main>
      </div>
    </SidebarLayout>
  );
}
