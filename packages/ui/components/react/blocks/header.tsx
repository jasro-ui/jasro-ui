"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button, buttonClass } from "../button";
import { Sheet, SheetContent, SheetFooter, SheetTitle, SheetTrigger } from "../sheet";
import { TextLink } from "../typography";

// An example: put your own pages here.
const links = [
  { title: "Features", href: "#features" },
  { title: "Prices", href: "#prices" },
  { title: "Questions", href: "#questions" },
  { title: "Contacts", href: "#contacts" },
];

export interface HeaderProps extends Omit<ComponentProps<"header">, "children"> {
  homeHref?: string;
  loginHref?: string;
  startHref?: string;
}

/** The top of a site: it stays in place while the page scrolls. On a phone the links go into a menu. */
export function Header({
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
        <HeaderMenu links={links} loginHref={loginHref} startHref={startHref} />
      </div>
    </header>
  );
}

export interface HeaderMenuProps {
  links: { title: string; href: string }[];
  loginHref: string;
  startHref: string;
}

/** The button with three lines and its panel. The button is seen only when the header is narrow. */
export function HeaderMenu({ links, loginHref, startHref }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" iconOnly aria-label="Open the menu" className="@3xl:hidden" />}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
        </svg>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle>Acme</SheetTitle>
        <nav aria-label="Main" className="-mx-3 mt-4">
          <ul>
            {links.map(({ title, href }) => (
              <li key={title}>
                {/* A link to a part of this page does not reload it, so the menu closes itself. */}
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center rounded-(--jasro-radius) px-3 font-medium transition-colors duration-(--jasro-speed-fast) hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SheetFooter className="grid justify-stretch">
          <a href={loginHref} className={buttonClass({ variant: "outline", size: "xl" })}>
            Sign in
          </a>
          <a href={startHref} className={buttonClass({ size: "xl" })}>
            Start for free
          </a>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
