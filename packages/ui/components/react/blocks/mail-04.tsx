"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "../popover";
import { Tab, Tabs, TabsList } from "../tabs";

export interface Mail04Notice {
  id: number;
  person: string;
  /** What happened, after the name of the person. */
  text: string;
  time: string;
  isNew?: boolean;
}

const example: Mail04Notice[] = [
  { id: 1, person: "Aziza Karimova", text: "gave you the task “Draw the new icons”", time: "5 minutes ago", isNew: true },
  { id: 2, person: "Timur Aliev", text: "answered your letter", time: "1 hour ago", isNew: true },
  { id: 3, person: "Olga Petrova", text: "paid for the order 1020", time: "Yesterday" },
  { id: 4, person: "Daniel Kim", text: "joined the team", time: "Monday" },
];

export interface Mail04Props extends Omit<ComponentProps<typeof Button>, "children"> {
  notices?: Mail04Notice[];
  /** Open the right page here. */
  onOpen?: (id: number) => void;
  /** Save that these are read. */
  onRead?: (ids: number[]) => void;
}

/** A bell for the header of an app. The badge counts what is new, a press opens the list. */
export function Mail04({
  notices: start = example,
  onOpen,
  onRead,
  className,
  ...props
}: Mail04Props) {
  const [notices, setNotices] = useState(start);
  const [filter, setFilter] = useState("All");
  const [isOpen, setIsOpen] = useState(false);
  const fresh = notices.filter(({ isNew }) => isNew);
  const shown = filter === "All" ? notices : fresh;

  function read(ids: number[]) {
    setNotices(notices.map((item) => (ids.includes(item.id) ? { ...item, isNew: false } : item)));
    onRead?.(ids);
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            iconOnly
            aria-label={`Notifications, ${fresh.length} new`}
            className={twMerge("relative", className)}
            {...props}
          />
        }
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 2a4 4 0 0 0-4 4c0 3.5-1.5 4.5-1.5 5.5h11C13.5 10.5 12 9.5 12 6a4 4 0 0 0-4-4M6.5 13.75a1.75 1.75 0 0 0 3 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {fresh.length > 0 && (
          <Badge
            aria-hidden="true"
            className="absolute -top-1.5 -right-1.5 h-4 min-w-4 justify-center rounded-full px-1 pb-0 text-[10px]"
          >
            {fresh.length}
          </Badge>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-88 p-0">
        <header className="flex items-center justify-between gap-3 px-4 pt-3 pb-2">
          <PopoverTitle>Notifications</PopoverTitle>
          <Button
            variant="ghost"
            size="sm"
            disabled={fresh.length === 0}
            onClick={() => read(fresh.map(({ id }) => id))}
            className="-mr-2"
          >
            Read all
          </Button>
        </header>
        <Tabs value={filter} onValueChange={setFilter} className="px-4 pb-2">
          <TabsList aria-label="What to show">
            <Tab value="All">All</Tab>
            <Tab value="New">New</Tab>
          </TabsList>
        </Tabs>
        <ul className="grid gap-0.5 p-2 pt-0">
          {shown.map(({ id, person, text, time, isNew }) => (
            <li key={id}>
              <Button
                variant="ghost"
                onClick={() => {
                  read([id]);
                  setIsOpen(false);
                  onOpen?.(id);
                }}
                className="h-auto w-full items-start justify-start gap-3 p-2 text-left font-normal whitespace-normal pointer-coarse:h-auto"
              >
                <Avatar name={person} aria-hidden="true" />
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span>
                    <span className="font-medium">{person}</span> {text}
                  </span>
                  <span className="text-xs text-muted">{time}</span>
                </span>
                {isNew && (
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary">
                    <span className="sr-only">New</span>
                  </span>
                )}
              </Button>
            </li>
          ))}
          {shown.length === 0 && (
            <li className="py-8 text-center text-muted">Nothing new</li>
          )}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
