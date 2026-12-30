"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button, buttonClass } from "../button";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { HeaderMenu, type HeaderProps } from "./header";
import { TextLink } from "../typography";

// An example: put your own pages here.
const groups = [
  {
    title: "Product",
    links: [
      { title: "Orders", text: "Every order in one list", href: "#orders" },
      { title: "Customers", text: "Who buys and how often", href: "#customers" },
      { title: "Reports", text: "Sales for a day or a year", href: "#reports" },
      { title: "Payments", text: "Cards, cash and transfers", href: "#payments" },
    ],
  },
  {
    title: "Help",
    links: [
      { title: "First steps", text: "Set up in five minutes", href: "#start" },
      { title: "Questions", text: "Short answers to common ones", href: "#questions" },
      { title: "What is new", text: "Changes of this month", href: "#news" },
      { title: "Write to us", text: "We answer within a day", href: "#contacts" },
    ],
  },
];

const links = [{ title: "Prices", href: "#prices" }];

/** Links are in groups: a click on a group opens a panel with its pages. */
export function HeaderGroups({
  homeHref = "/",
  loginHref = "/login",
  startHref = "/signup",
  className,
  ...props
}: HeaderProps) {
  return (
    <header
      className={twMerge(
        "@container sticky top-0 z-40 w-full border-b border-line bg-bg px-4 text-fg",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2">
        <a
          href={homeHref}
          className="mr-6 rounded-(--jasro-radius-sm) font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          Acme
        </a>
        <nav aria-label="Main" className="hidden @3xl:block">
          <ul className="flex gap-1">
            {groups.map((group) => (
              <li key={group.title}>
                <Group {...group} />
              </li>
            ))}
            {links.map(({ title, href }) => (
              <li key={title}>
                <TextLink
                  href={href}
                  variant="muted" className="flex h-8 items-center rounded-(--jasro-radius) px-3 text-sm"
                >
                  {title}
                </TextLink>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={loginHref}
          className={buttonClass({ variant: "ghost", className: "ml-auto hidden @3xl:inline-flex" })}
        >
          Sign in
        </a>
        <a href={startHref} className={buttonClass({ className: "ml-auto @3xl:ml-0" })}>
          Start for free
        </a>
        <HeaderMenu
          links={[...groups.flatMap((group) => group.links), ...links]}
          loginHref={loginHref}
          startHref={startHref}
        />
      </div>
    </header>
  );
}

function Group({ title, links }: (typeof groups)[number]) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            className="group/trigger font-normal text-muted hover:text-fg data-popup-open:bg-soft data-popup-open:text-fg"
          />
        }
      >
        {title}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-3.5 transition-transform duration-(--jasro-speed) group-data-popup-open/trigger:rotate-180 motion-reduce:transition-none"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={12} aria-label={title} className="w-128 p-2">
        <ul className="grid grid-cols-2 gap-1">
          {links.map((link) => (
            <li key={link.title}>
              {/* A link to a part of this page does not reload it, so the panel closes itself. */}
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="grid gap-0.5 rounded-(--jasro-radius) p-3 transition-colors duration-(--jasro-speed-fast) hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                <span className="font-medium">{link.title}</span>
                <span className="text-muted">{link.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
}
