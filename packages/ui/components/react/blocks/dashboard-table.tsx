"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Select, SelectItem } from "../select";
import { Table } from "../table";
import { Heading, Text } from "../typography";

const PAGE_SIZE = 5;

// An example: put your own people here.
const customers = [
  { id: 1, name: "Aziza Karimova", email: "aziza@example.com", status: "Active", orders: 12 },
  { id: 2, name: "Timur Aliev", email: "timur@example.com", status: "New", orders: 1 },
  { id: 3, name: "Malika Yusupova", email: "malika@example.com", status: "Active", orders: 8 },
  { id: 4, name: "Daniel Kim", email: "daniel@example.com", status: "Blocked", orders: 3 },
  { id: 5, name: "Olga Petrova", email: "olga@example.com", status: "Active", orders: 21 },
  { id: 6, name: "Sardor Umarov", email: "sardor@example.com", status: "New", orders: 2 },
  { id: 7, name: "Emma Brown", email: "emma@example.com", status: "Active", orders: 5 },
  { id: 8, name: "Rustam Saidov", email: "rustam@example.com", status: "Active", orders: 9 },
];

const statuses = ["All", "Active", "New", "Blocked"];

/** A list with search, a filter, selected rows and pages. */
export function DashboardTable({ className, ...props }: Omit<ComponentProps<"div">, "children">) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);

  const search = query.trim().toLowerCase();
  const found = customers.filter(
    (customer) =>
      (status === "All" || customer.status === status) &&
      `${customer.name} ${customer.email}`.toLowerCase().includes(search),
  );
  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const rows = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allSelected = rows.length > 0 && rows.every(({ id }) => selected.includes(id));

  // Another list starts from the first page, and nothing hidden stays selected.
  function restart() {
    setPage(1);
    setSelected([]);
  }

  function move(next: number) {
    setPage(next);
    setSelected([]);
  }

  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 @3xl:p-6">
        <header className="flex items-center justify-between gap-3">
          <Heading size={3}>Customers</Heading>
          <Button>Add</Button>
        </header>

        <div className="flex gap-2">
          <Input
            type="search"
            aria-label="Search by name or email"
            placeholder="Search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              restart();
            }}
            className="min-w-0 flex-1 @3xl:max-w-64"
          />
          <Select
            aria-label="Status"
            value={status}
            onValueChange={(next) => {
              setStatus(next ?? "All");
              restart();
            }}
            className="w-28 shrink-0"
          >
            {statuses.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </Select>
        </div>

        <Table>
          <thead>
            <tr>
              <th className="w-10">
                <Checkbox
                  aria-label="Select all"
                  checked={allSelected}
                  onChange={() => setSelected(allSelected ? [] : rows.map(({ id }) => id))}
                />
              </th>
              <th>Customer</th>
              <th>Status</th>
              <th className="text-right">Orders</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ id, name, email, status: state, orders }) => (
              <tr key={id} aria-selected={selected.includes(id)}>
                <td>
                  <Checkbox
                    aria-label={`Select ${name}`}
                    checked={selected.includes(id)}
                    onChange={() =>
                      setSelected((ids) =>
                        ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
                      )
                    }
                  />
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={name} aria-hidden="true" className="hidden @xl:inline-flex" />
                    <div>
                      <p className="font-medium whitespace-nowrap">{name}</p>
                      <p className="text-muted">{email}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <Badge
                    variant={state === "Blocked" ? "danger" : state === "New" ? "outline" : "soft"}
                  >
                    {state}
                  </Badge>
                </td>
                <td className="text-right tabular-nums">{orders}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="py-10 text-center text-muted">
                  Nobody found
                </td>
              </tr>
            )}
          </tbody>
        </Table>

        <footer className="flex flex-wrap items-center justify-between gap-3">
          <Text size="sm" muted role="status">
            {selected.length > 0 ? `${selected.length} selected` : `${found.length} in total`}
          </Text>
          <div className="flex items-center gap-2">
            <Text as="span" size="sm" muted className="tabular-nums">
              {page} of {pages}
            </Text>
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => move(page - 1)}
            >
              Back
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page === pages}
              onClick={() => move(page + 1)}
            >
              Next
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
