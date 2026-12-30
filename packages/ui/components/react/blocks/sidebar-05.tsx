"use client";

import { type ReactNode, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Input } from "../input";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  type SidebarLayoutProps,
  SidebarTrigger,
  useSidebar,
} from "../sidebar";
import { Heading, Text } from "../typography";

// An example: put your own comments, files and changes here.
const comments = [
  { id: 1, name: "Timur Aliev", time: "10:24", text: "The title is too long for a phone." },
  { id: 2, name: "Olga Petrova", time: "11:02", text: "I made it shorter. Is it better now?" },
];

const files = ["Contract.pdf", "Photos.zip", "Prices.xlsx"];

const changes = [
  { name: "Olga Petrova", text: "changed the title", time: "11:01" },
  { name: "Aziza Karimova", text: "added a file", time: "09:40" },
  { name: "Aziza Karimova", text: "created the page", time: "09:12" },
];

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

type Tab = "Comments" | "Files" | "History";

function Details({ onComment }: { onComment?: (text: string) => void }) {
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
      content: (
        <>
          <ul className="grid gap-4">
            {added.map(({ id, name, time, text }) => (
              <li key={id} className="flex gap-2.5">
                <Avatar name={name} size="sm" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="truncate font-medium">{name}</span>
                    <span className="shrink-0 text-xs text-muted">{time}</span>
                  </p>
                  <Text size="sm" className="wrap-anywhere">
                    {text}
                  </Text>
                </div>
              </li>
            ))}
          </ul>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const text = String(new FormData(event.currentTarget).get("text")).trim();
              if (!text) return;
              add(text);
              event.currentTarget.reset();
            }}
            className="mt-auto flex gap-2"
          >
            <Input name="text" aria-label="Your comment" placeholder="Your comment" required />
            <Button type="submit" iconOnly aria-label="Send">
              <Icon path="M3 8h10 M9 4l4 4-4 4" />
            </Button>
          </form>
        </>
      ),
    },
    {
      title: "Files",
      icon: "M4 2h5l3 3v9H4ZM9 2v3h3",
      badge: files.length,
      content: (
        <ul className="grid divide-y divide-line text-sm">
          {files.map((name) => (
            <li key={name} className="truncate py-2.5 first:pt-0">
              {name}
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "History",
      icon: "M8 13.75a5.75 5.75 0 1 0 0-11.5 5.75 5.75 0 0 0 0 11.5ZM8 5v3l2 1.5",
      content: (
        <ol className="grid gap-4 text-sm">
          {changes.map(({ name, text, time }) => (
            <li key={text}>
              <p>
                <span className="font-medium">{name}</span> {text}
              </p>
              <p className="text-xs text-muted">{time}</p>
            </li>
          ))}
        </ol>
      ),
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
