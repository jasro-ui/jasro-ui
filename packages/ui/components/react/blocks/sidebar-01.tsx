"use client";

import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Breadcrumb, BreadcrumbItem } from "../breadcrumb";
import { Command, CommandGroup, CommandItem } from "../command";
import { Dialog, DialogContent, DialogTitle } from "../dialog";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../dropdown";
import { Kbd } from "../kbd";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  type SidebarLayoutProps,
  SidebarMenu,
  SidebarTrigger,
  useSidebar,
} from "../sidebar";

interface Page {
  title: string;
  href: string;
  icon?: string;
  badge?: number;
  /** Pages inside this one. They open under it. */
  pages?: Page[];
}

// An example: put your own pages here. The menu, the search and the path all read this list.
const groups: { title: string; pages: Page[] }[] = [
  {
    title: "Shop",
    pages: [
      { title: "Overview", href: "#overview", icon: "M2.5 2.5h4.5V7H2.5zM9 2.5h4.5V7H9zM2.5 9H7v4.5H2.5zM9 9h4.5v4.5H9z" },
      { title: "Orders", href: "#orders", icon: "M3.5 2h9v12l-2.25-1.5L8 14l-2.25-1.5L3.5 14zM6 5.5h4M6 8.5h4", badge: 3 },
      {
        title: "Catalog",
        href: "#catalog",
        icon: "M8 1.75 13.5 4.9v6.2L8 14.25 2.5 11.1V4.9ZM2.5 4.9 8 8l5.5-3.1M8 8v6.25",
        pages: [
          { title: "Products", href: "#products" },
          { title: "Categories", href: "#categories" },
        ],
      },
      { title: "Customers", href: "#customers", icon: "M8 8a2.75 2.75 0 1 0 0-5.5A2.75 2.75 0 0 0 8 8ZM2.75 13.5a5.25 5.25 0 0 1 10.5 0" },
    ],
  },
  {
    title: "Manage",
    pages: [
      { title: "Reports", href: "#reports", icon: "M2.5 13.5h11M4.5 11V8M8 11V3.5M11.5 11V6" },
      {
        title: "Settings",
        href: "#settings",
        icon: "M2.5 4.5h6M11.5 4.5h2M8.5 3v3M2.5 11.5h2M7.5 11.5h6M4.5 10v3",
        pages: [
          { title: "Team", href: "#team" },
          { title: "Billing", href: "#billing" },
        ],
      },
    ],
  },
];

const shops = ["Acme", "Acme Studio"];

export interface Sidebar01Props extends SidebarLayoutProps {
  /** The title of the page that is open now: take it from your router. */
  page?: string;
  /** Without it the items are ordinary links. */
  onNavigate?: (page: string) => void;
  /** Buttons on the right of the header. */
  actions?: ReactNode;
}

/**
 * The frame of an admin panel: a choice of the shop, search on the "/" key, nested pages, the user,
 * a header with the path, and your page inside.
 */
export function Sidebar01({
  page = "Overview",
  onNavigate,
  actions,
  className,
  children,
  ...props
}: Sidebar01Props) {
  const content = useRef<HTMLDivElement>(null);
  const [shop, setShop] = useState(shops[0]!);
  const parent = groups
    .flatMap(({ pages }) => pages)
    .find(({ pages }) => pages?.some(({ title }) => title === page));

  const linkTo = ({ title, href }: Page) => ({
    href,
    onClick: (event: MouseEvent) => {
      if (!onNavigate) return;
      event.preventDefault();
      onNavigate(title);
    },
  });

  // A new page starts from its top.
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0;
  }, [page]);

  return (
    // The frame is as tall as the screen, and only the page inside scrolls.
    <SidebarLayout
      className={twMerge("h-dvh min-h-0 overflow-hidden", className)}
      {...props}
    >
      <Sidebar label={shop}>
        <SidebarHeader>
          <ShopMenu shop={shop} onChange={setShop} />
          <Search linkTo={linkTo} />
        </SidebarHeader>
        <SidebarContent aria-label="Pages">
          {groups.map(({ title, pages }) => (
            <SidebarGroup key={title} title={title}>
              {pages.map((item) =>
                item.pages ? (
                  <SidebarMenu
                    key={item.title}
                    title={item.title}
                    icon={<Icon path={item.icon!} />}
                    defaultOpen={item === parent}
                  >
                    {item.pages.map((inner) => (
                      <SidebarItem key={inner.title} current={inner.title === page} {...linkTo(inner)}>
                        {inner.title}
                      </SidebarItem>
                    ))}
                  </SidebarMenu>
                ) : (
                  <SidebarItem
                    key={item.title}
                    icon={<Icon path={item.icon!} />}
                    badge={item.badge}
                    current={item.title === page}
                    {...linkTo(item)}
                  >
                    {item.title}
                  </SidebarItem>
                ),
              )}
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <UserMenu />
        </SidebarFooter>
      </Sidebar>

      <div ref={content} className="flex min-w-0 flex-1 flex-col overflow-y-auto">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b border-line bg-bg px-3 @3xl:px-4">
          <SidebarTrigger />
          <Breadcrumb className="min-w-0">
            {/* On a phone there is room only for the page itself. */}
            <BreadcrumbItem className="hidden @lg:flex">{shop}</BreadcrumbItem>
            {parent && <BreadcrumbItem className="hidden @lg:flex">{parent.title}</BreadcrumbItem>}
            <BreadcrumbItem current className="@max-lg:[&>svg]:hidden">
              {page}
            </BreadcrumbItem>
          </Breadcrumb>
          <div className="ml-auto flex items-center gap-2">{actions}</div>
        </header>
        <main className="flex min-w-0 flex-1 shrink-0 basis-auto flex-col gap-4 p-4 @3xl:p-6">{children}</main>
      </div>
    </SidebarLayout>
  );
}

function ShopMenu({ shop, onChange }: { shop: string; onChange: (shop: string) => void }) {
  return (
    <Dropdown>
      <DropdownTrigger
        render={
          <SidebarItem
            icon={<Icon path="M8 1.75 14.25 8 8 14.25 1.75 8Z" />}
            badge={<Icon path="m5 6 3-3 3 3M5 10l3 3 3-3" />}
          />
        }
      >
        {shop}
      </DropdownTrigger>
      <DropdownContent>
        <DropdownRadioGroup value={shop} onValueChange={onChange}>
          {shops.map((name) => (
            <DropdownRadioItem key={name} value={name}>
              {name}
            </DropdownRadioItem>
          ))}
        </DropdownRadioGroup>
        <DropdownSeparator />
        <DropdownItem>New shop</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

type LinkTo = (page: Page) => { href: string; onClick: (event: MouseEvent) => void };

/** Search in the pages. It opens with the "/" key too. */
function Search({ linkTo }: { linkTo: LinkTo }) {
  const [open, setOpen] = useState(false);
  const { closePanel } = useSidebar();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      // In a field it is an ordinary letter.
      const target = event.target as HTMLElement;
      if (target.isContentEditable || target.closest("input, textarea, select")) return;
      event.preventDefault();
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <SidebarItem
        icon={<Icon path="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM10.75 10.75 14 14" />}
        badge={<Kbd>/</Kbd>}
        onClick={() => setOpen(true)}
      >
        Search
      </SidebarItem>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <DialogTitle className="sr-only">Search in pages</DialogTitle>
          <Command placeholder="Where to?" className="rounded-none border-0">
            {groups.map(({ title, pages }) => (
              <CommandGroup key={title} label={title}>
                {pages
                  .flatMap((item) => item.pages ?? item)
                  .map((item) => {
                    const { href, onClick } = linkTo(item);
                    return (
                      <CommandItem
                        key={item.title}
                        value={item.title}
                        render={<a href={href} />}
                        onClick={(event) => {
                          onClick(event);
                          setOpen(false);
                          closePanel();
                        }}
                      >
                        {item.title}
                      </CommandItem>
                    );
                  })}
              </CommandGroup>
            ))}
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}

function UserMenu() {
  return (
    <Dropdown>
      <DropdownTrigger
        render={
          <SidebarItem
            icon={<Avatar name="Aziza Karimova" size="xs" />}
            badge={<Icon path="m5 6 3-3 3 3M5 10l3 3 3-3" />}
          />
        }
      >
        Aziza Karimova
      </DropdownTrigger>
      <DropdownContent side="top">
        <DropdownItem>Account</DropdownItem>
        <DropdownItem>Help</DropdownItem>
        <DropdownSeparator />
        <DropdownItem>Sign out</DropdownItem>
      </DropdownContent>
    </Dropdown>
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
