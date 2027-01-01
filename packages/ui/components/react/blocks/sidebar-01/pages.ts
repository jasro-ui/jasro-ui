import type { MouseEvent } from "react";

export interface Page {
  title: string;
  href: string;
  icon?: string;
  badge?: number;
  /** Pages inside this one. They open under it. */
  pages?: Page[];
}

// An example: put your own pages here. The menu, the search and the path all read this list.
export const groups: { title: string; pages: Page[] }[] = [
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

export const shops = ["Acme", "Acme Studio"];

/** What a link to a page needs. */
export type LinkTo = (page: Page) => { href: string; onClick: (event: MouseEvent) => void };

/** The page that has this one inside. */
export const parentOf = (page: string) =>
  groups.flatMap(({ pages }) => pages).find(({ pages }) => pages?.some(({ title }) => title === page));
