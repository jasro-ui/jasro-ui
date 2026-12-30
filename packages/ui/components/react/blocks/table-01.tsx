"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button, buttonClass } from "../button";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../dropdown";
import { Table } from "../table";
import { Heading } from "../typography";

export interface Table01Order {
  id: number;
  name: string;
  email: string;
  date: string;
  status: "Paid" | "Waiting" | "Refunded";
  total: number;
}

const example: Table01Order[] = [
  { id: 1024, name: "Aziza Karimova", email: "aziza@example.com", date: "Today, 10:24", status: "Paid", total: 48 },
  { id: 1023, name: "Timur Aliev", email: "timur@example.com", date: "Today, 09:10", status: "Waiting", total: 120.5 },
  { id: 1022, name: "Malika Yusupova", email: "malika@example.com", date: "Yesterday", status: "Paid", total: 16.9 },
  { id: 1021, name: "Daniel Kim", email: "daniel@example.com", date: "Yesterday", status: "Paid", total: 64 },
  { id: 1020, name: "Olga Petrova", email: "olga@example.com", date: "Dec 27", status: "Refunded", total: 32 },
];

const looks = { Paid: "soft", Waiting: "outline", Refunded: "danger" } as const;

export interface Table01Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  orders?: Table01Order[];
  /** The page with all the orders. Without it there is no button. */
  allHref?: string;
  onOpen?: (id: number) => void;
  onRefund?: (id: number) => void;
}

/** The latest orders with a menu in every row. On a phone the less important columns hide. */
export function Table01({
  heading = "Latest orders",
  orders = example,
  allHref,
  onOpen,
  onRefund,
  className,
  ...props
}: Table01Props) {
  return (
    <div className={twMerge("@container grid w-full gap-3 text-fg", className)} {...props}>
      <header className="flex items-center justify-between gap-3">
        <Heading level={3} size={4}>
          {heading}
        </Heading>
        {allHref && (
          <a href={allHref} className={buttonClass({ variant: "outline", size: "sm" })}>
            See all
          </a>
        )}
      </header>
      <Table>
        <thead>
          <tr>
            <th>Customer</th>
            <th className="hidden @2xl:table-cell">Order</th>
            <th className="hidden @lg:table-cell">Date</th>
            <th>Status</th>
            <th className="text-right">Total</th>
            <th className="relative">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ id, name, email, date, status, total }) => (
            <tr key={id}>
              <td>
                <div className="flex items-center gap-3">
                  <Avatar name={name} aria-hidden="true" className="hidden @md:inline-flex" />
                  <div className="min-w-0">
                    <p className="font-medium @md:whitespace-nowrap">{name}</p>
                    <p className="hidden text-muted @xl:block">{email}</p>
                  </div>
                </div>
              </td>
              <td className="hidden text-muted tabular-nums @2xl:table-cell">{id}</td>
              <td className="hidden whitespace-nowrap text-muted @lg:table-cell">{date}</td>
              <td>
                <Badge variant={looks[status]}>{status}</Badge>
              </td>
              <td className="text-right font-medium tabular-nums">{money.format(total)}</td>
              <td className="w-8 pl-0">
                <Dropdown>
                  <DropdownTrigger
                    render={<Button variant="ghost" size="sm" iconOnly aria-label={`Order ${id}`} />}
                  >
                    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <circle cx="3.5" cy="8" r="1.25" />
                      <circle cx="8" cy="8" r="1.25" />
                      <circle cx="12.5" cy="8" r="1.25" />
                    </svg>
                  </DropdownTrigger>
                  <DropdownContent align="end">
                    <DropdownItem onClick={() => onOpen?.(id)}><svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
<path d="M6.5 3H4.25C3.56 3 3 3.56 3 4.25v7.5c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25V9.5M9.5 3H13v3.5M13 3 7.5 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>Open</DropdownItem>
                    <DropdownItem onClick={() => navigator.clipboard.writeText(String(id))}>
<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
<path d="M5.5 5.5v-2c0-.55.45-1 1-1h6c.55 0 1 .45 1 1v6c0 .55-.45 1-1 1h-2M3.5 5.5h6c.55 0 1 .45 1 1v6c0 .55-.45 1-1 1h-6c-.55 0-1-.45-1-1v-6c0-.55.45-1 1-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>
                      Copy the number
                    </DropdownItem>
                    <DropdownSeparator />
                    <DropdownItem
                      variant="danger"
                      disabled={status === "Refunded"}
                      onClick={() => onRefund?.(id)}
                    >
<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
<path d="M5.5 3 2.5 6l3 3M2.5 6h7a4 4 0 0 1 0 8H7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>
                      Refund
                    </DropdownItem>
                  </DropdownContent>
                </Dropdown>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
