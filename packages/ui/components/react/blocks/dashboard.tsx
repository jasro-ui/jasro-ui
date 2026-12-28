"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../dropdown";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "../sheet";
import { Table } from "../table";
import { Heading, Text } from "../typography";

// Everything here is an example: put your own pages and data in place of it.
const pages = [
  { title: "Overview", href: "#overview", icon: "M2.5 2.5h4.5V7H2.5zM9 2.5h4.5V7H9zM2.5 9H7v4.5H2.5zM9 9h4.5v4.5H9z", current: true },
  { title: "Orders", href: "#orders", icon: "M3.5 2h9v12l-2.25-1.5L8 14l-2.25-1.5L3.5 14zM6 5.5h4M6 8.5h4" },
  { title: "Customers", href: "#customers", icon: "M8 8a2.75 2.75 0 1 0 0-5.5A2.75 2.75 0 0 0 8 8ZM2.75 13.5a5.25 5.25 0 0 1 10.5 0" },
  { title: "Reports", href: "#reports", icon: "M2.5 13.5h11M4.5 11V8M8 11V3.5M11.5 11V6" },
];

const numbers = [
  { title: "Revenue", value: "$12,480", change: "+8%" },
  { title: "Orders", value: "324", change: "+12%" },
  { title: "New customers", value: "58", change: "+3%" },
  { title: "Refunds", value: "4", change: "−2%" },
];

const orders = [
  { id: 1024, name: "Aziza Karimova", status: "Paid", total: "$48.00" },
  { id: 1023, name: "Timur Aliev", status: "Waiting", total: "$120.50" },
  { id: 1022, name: "Malika Yusupova", status: "Paid", total: "$16.90" },
  { id: 1021, name: "Daniel Kim", status: "Paid", total: "$64.00" },
  { id: 1020, name: "Olga Petrova", status: "Refunded", total: "$32.00" },
];

/**
 * A menu on the left, numbers and a table. It looks at its own width, not at the screen: when there
 * is little room, the menu moves into a panel behind a button.
 */
export function Dashboard({ className, ...props }: Omit<ComponentProps<"div">, "children">) {
  return (
    <div className={twMerge("@container min-h-dvh w-full bg-bg text-fg", className)} {...props}>
      <div className="grid min-h-[inherit] @3xl:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden flex-col gap-6 border-r border-line p-3 @3xl:flex">
          <Text as="span" className="px-2.5 pt-2 font-semibold">
            Acme
          </Text>
          <Menu />
          <UserMenu />
        </aside>

        <div className="grid min-w-0 content-start gap-6 p-4 @3xl:p-6">
          <header className="flex items-center gap-2">
            <Sheet>
              <SheetTrigger
                aria-label="Open the menu"
                render={<Button variant="outline" iconOnly className="@3xl:hidden" />}
              >
                <Icon path="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
              </SheetTrigger>
              <SheetContent side="left" className="max-w-64 gap-6 p-3">
                <SheetTitle className="px-2.5 pt-2">Acme</SheetTitle>
                <Menu />
                <UserMenu />
              </SheetContent>
            </Sheet>
            <Heading size={3}>Overview</Heading>
            <Button className="ml-auto">New order</Button>
          </header>

          <dl className="grid grid-cols-2 gap-3 @5xl:grid-cols-4">
            {numbers.map(({ title, value, change }) => (
              <Card key={title} className="grid gap-1 p-4">
                <dt className="text-sm text-muted">{title}</dt>
                <dd className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <span className="text-2xl/8 font-semibold tabular-nums">{value}</span>
                  <span className="text-xs text-muted tabular-nums">{change}</span>
                </dd>
              </Card>
            ))}
          </dl>

          <section className="grid min-w-0 gap-3">
            <Heading level={3} size={4}>
              Latest orders
            </Heading>
            <Table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Status</th>
                  <th className="text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(({ id, name, status, total }) => (
                  <tr key={id}>
                    <td className="text-muted tabular-nums">{id}</td>
                    <td className="whitespace-nowrap">{name}</td>
                    <td>
                      <Badge variant={status === "Paid" ? "soft" : "outline"}>{status}</Badge>
                    </td>
                    <td className="text-right tabular-nums">{total}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </section>
        </div>
      </div>
    </div>
  );
}

function Menu() {
  return (
    <nav aria-label="Pages" className="grid gap-0.5">
      {pages.map(({ title, href, icon, current }) => (
        <a
          key={title}
          href={href}
          aria-current={current ? "page" : undefined}
          className="flex h-8 items-center gap-2 rounded-(--jasro-radius) px-2.5 text-sm font-medium text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary aria-[current=page]:bg-soft aria-[current=page]:text-fg pointer-coarse:h-10"
        >
          <Icon path={icon} />
          {title}
        </a>
      ))}
    </nav>
  );
}

function UserMenu() {
  return (
    <Dropdown>
      <DropdownTrigger
        render={<Button variant="ghost" className="mt-auto h-10 w-full justify-start px-2" />}
      >
        <Avatar name="Aziza Karimova" size="xs" />
        <span className="truncate">Aziza Karimova</span>
      </DropdownTrigger>
      <DropdownContent side="top">
        <DropdownItem>Settings</DropdownItem>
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
