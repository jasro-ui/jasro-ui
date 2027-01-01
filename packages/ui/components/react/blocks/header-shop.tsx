import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Input } from "../input";
import { Odometer } from "../odometer";
import { TextLink } from "../typography";

// An example: put your own sections here.
const sections = [
  { title: "New", href: "#new" },
  { title: "Clothes", href: "#clothes" },
  { title: "Shoes", href: "#shoes" },
  { title: "Bags", href: "#bags" },
  { title: "For home", href: "#home" },
  { title: "Sale", href: "#sale" },
];

export interface HeaderShopProps extends Omit<ComponentProps<"header">, "children"> {
  homeHref?: string;
  loginHref?: string;
  cartHref?: string;
  /** How many things are in the cart. */
  cartCount?: number;
  onSearch: (text: string) => void;
}

/** For a shop: search, the cart and a line with sections. */
export function HeaderShop({
  homeHref = "/",
  loginHref = "/login",
  cartHref = "/cart",
  cartCount = 0,
  onSearch,
  className,
  ...props
}: HeaderShopProps) {
  return (
    <header
      className={twMerge(
        "@container sticky top-0 z-40 w-full border-b border-line bg-bg px-4 text-fg",
        className,
      )}
      {...props}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center gap-2 pt-3 @3xl:flex-nowrap">
          <a
            href={homeHref}
            className="mr-auto rounded-(--jasro-radius-sm) font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary @3xl:mr-6"
          >
            Acme
          </a>
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              onSearch(String(new FormData(event.currentTarget).get("search")).trim());
            }}
            className="relative order-last w-full @3xl:order-none @3xl:mr-auto @3xl:max-w-md"
          >
            <Icon
              path="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM10.75 10.75 14 14"
              className="pointer-events-none absolute inset-y-0 left-2.5 my-auto text-muted"
            />
            <Input
              type="search"
              name="search"
              aria-label="Search"
              placeholder="What are you looking for?"
              className="pl-8.5"
            />
          </form>
          <a href={loginHref} className={buttonClass({ variant: "ghost" })}>
            Sign in
          </a>
          <a
            href={cartHref}
            aria-label={`Cart, things in it: ${cartCount}`}
            className={buttonClass({ variant: "outline" })}
          >
            <Icon path="M3.25 5.25h9.5l.75 8.5h-11l.75-8.5ZM5.5 7V4.5a2.5 2.5 0 0 1 5 0V7" />
            <Odometer value={cartCount} />
          </a>
        </div>
        <nav aria-label="Sections" className="-mx-4 overflow-x-auto px-1 py-2 [scrollbar-width:none]">
          <ul className="flex w-max gap-1">
            {sections.map(({ title, href }) => (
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
      </div>
    </header>
  );
}

function Icon({ path, className }: { path: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={twMerge("size-4 shrink-0", className)}
    >
      <path d={path} />
    </svg>
  );
}
