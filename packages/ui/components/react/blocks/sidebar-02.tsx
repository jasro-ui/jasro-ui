"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Button } from "../button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  type SidebarLayoutProps,
  SidebarTrigger,
} from "../sidebar";
import { Tooltip } from "../tooltip";
import { Heading } from "../typography";

// An example: put your own sections and pages here.
const sections = [
  {
    title: "Home",
    icon: "M2.5 7 8 2.5 13.5 7v6.5h-11ZM6.5 13.5V9.5h3v4",
    groups: [
      { title: "For you", pages: ["Overview", "Activity", "Saved"] },
      { title: "Recent", pages: ["Spring sale", "New website"] },
    ],
  },
  {
    title: "Projects",
    icon: "M2 3.5h4l1.5 2H14v7.5H2Z",
    groups: [
      { title: "Active", pages: ["Mobile app", "Checkout", "Brand"] },
      { title: "Done", pages: ["Old website", "Research"] },
    ],
  },
  {
    title: "People",
    icon: "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM2 13a4 4 0 0 1 8 0M10.5 3.25a2.25 2.25 0 0 1 0 4M12 9.5a4 4 0 0 1 2 3.5",
    groups: [{ title: "Teams", pages: ["Design", "Development", "Support"] }],
  },
];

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
          <nav
            aria-label="Sections"
            className="flex w-14 shrink-0 flex-col items-center gap-1 border-r border-line py-3"
          >
            {sections.map((item) => (
              <Tooltip key={item.title} content={item.title} side="right">
                <Button
                  variant="ghost"
                  iconOnly
                  aria-label={item.title}
                  aria-current={item === section || undefined}
                  onClick={() => {
                    setSection(item);
                    setPage(item.groups[0]!.pages[0]!);
                  }}
                  className="text-muted hover:text-fg aria-current:bg-soft aria-current:text-fg"
                >
                  <Icon path={item.icon} />
                </Button>
              </Tooltip>
            ))}
            <Avatar name="Aziza Karimova" className="mt-auto" />
          </nav>
          <div className="flex min-w-0 flex-1 flex-col gap-3 py-3">
            <SidebarHeader>
              <Heading size={4} className="flex h-8 items-center px-2">
                {section.title}
              </Heading>
            </SidebarHeader>
            <SidebarContent aria-label={section.title}>
              {section.groups.map(({ title, pages }) => (
                <SidebarGroup key={title} title={title}>
                  {pages.map((name) => (
                    <SidebarItem
                      key={name}
                      href={`#${name.toLowerCase().replaceAll(" ", "-")}`}
                      current={name === page}
                      onClick={() => setPage(name)}
                    >
                      {name}
                    </SidebarItem>
                  ))}
                </SidebarGroup>
              ))}
            </SidebarContent>
          </div>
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
