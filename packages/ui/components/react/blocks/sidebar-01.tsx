"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Breadcrumb, BreadcrumbItem } from "../breadcrumb";
import {
  Sidebar,
  SidebarFooter,
  SidebarHeader,
  SidebarLayout,
  type SidebarLayoutProps,
  SidebarTrigger,
} from "../sidebar";
import { PageMenu } from "./sidebar-01/page-menu";
import { type LinkTo, parentOf, shops } from "./sidebar-01/pages";
import { Search } from "./sidebar-01/search";
import { ShopMenu } from "./sidebar-01/shop-menu";
import { UserMenu } from "./sidebar-01/user-menu";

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
  const parent = parentOf(page);

  const linkTo: LinkTo = ({ title, href }) => ({
    href,
    onClick: (event) => {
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
        <PageMenu page={page} linkTo={linkTo} />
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
