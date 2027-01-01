"use client";

import { twMerge } from "tailwind-merge";
import { Sidebar, SidebarLayout, type SidebarLayoutProps, SidebarTrigger } from "../sidebar";
import { Heading } from "../typography";
import { Details } from "./sidebar-05/details";

export interface Sidebar05Props extends SidebarLayoutProps {
  /** Save a new comment here. */
  onComment?: (text: string) => void;
}

/** A sidebar on the right, next to a document: comments, files and the history of changes. */
export function Sidebar05({ onComment, className, children, ...props }: Sidebar05Props) {
  return (
    <SidebarLayout
      className={twMerge("h-dvh min-h-0 overflow-hidden", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 bg-bg px-3 @3xl:px-4">
          <Heading size={4} className="truncate">
            {"Return rules"}
          </Heading>
          <SidebarTrigger className="ml-auto -scale-x-100" />
        </header>
        <main className="flex min-w-0 flex-1 shrink-0 basis-auto flex-col gap-4 p-4 @3xl:p-6">{children}</main>
      </div>
      <Sidebar label="About the document" side="right" className="w-72">
        <Details onComment={onComment} />
      </Sidebar>
    </SidebarLayout>
  );
}
