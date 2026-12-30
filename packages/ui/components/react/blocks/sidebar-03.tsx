"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Progress } from "../progress";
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
import { Heading, Text } from "../typography";
import { Card } from "../card";

// An example: put your own pages here.
const pages = [
  { title: "Files", href: "#files", icon: "M2 3.5h4l1.5 2H14v7.5H2Z" },
  { title: "Favorites", href: "#favorites", icon: "m8 2.25 1.75 3.6 3.95.55-2.85 2.8.65 3.95L8 11.3l-3.5 1.85.65-3.95L2.3 6.4l3.95-.55Z" },
  { title: "Shared", href: "#shared", icon: "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM2 13a4 4 0 0 1 8 0M10.5 3.25a2.25 2.25 0 0 1 0 4M12 9.5a4 4 0 0 1 2 3.5", badge: 2 },
  { title: "Recent", href: "#recent", icon: "M8 13.75a5.75 5.75 0 1 0 0-11.5 5.75 5.75 0 0 0 0 11.5ZM8 5v3l2 1.5" },
  { title: "Trash", href: "#trash", icon: "M2.5 4.5h11M6 4.5v-2h4v2M4 4.5l.5 9h7l.5-9" },
];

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
        <SidebarContent aria-label="Pages">
          <SidebarGroup>
            {pages.map(({ title, href, icon, badge }) => (
              <SidebarItem
                key={title}
                href={href}
                icon={<Icon path={icon} />}
                badge={badge}
                current={title === page}
                onClick={() => setPage(title)}
              >
                {title}
              </SidebarItem>
            ))}
          </SidebarGroup>
        </SidebarContent>
        {/* There is no room for it next to the icons. */}
        <SidebarFooter className="group-data-[collapsed=true]/sidebar:hidden">
          <Card className="grid gap-3 rounded-(--jasro-radius-lg) bg-transparent p-3">
            <Progress value={80} label="Storage" showValue />
            <Text size="sm" muted className="whitespace-nowrap">
              8 of 10 GB are used
            </Text>
            <Button size="sm" variant="soft">
              Get more
            </Button>
          </Card>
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
