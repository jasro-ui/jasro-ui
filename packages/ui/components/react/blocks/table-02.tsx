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

export interface Table02Customer {
  id: number;
  name: string;
  email: string;
  status: string;
  orders: number;
}

const example: Table02Customer[] = [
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

type Sort = "name" | "orders";

export interface Table02Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  customers?: Table02Customer[];
  onAdd?: () => void;
  /** Delete the selected people here too. */
  onDelete?: (ids: number[]) => void;
}

/** A list with search, a filter, order, selected rows and pages. */
export function Table02({
  heading = "Customers",
  customers: start = example,
  onAdd,
  onDelete,
  className,
  ...props
}: Table02Props) {
  const [customers, setCustomers] = useState(start);
  const [sort, setSort] = useState<{ by: Sort; down: boolean }>({ by: "name", down: false });
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);

  const search = query.trim().toLowerCase();
  const found = customers
    .filter(
    (customer) =>
      (status === "All" || customer.status === status) &&
      `${customer.name} ${customer.email}`.toLowerCase().includes(search),
    )
    .sort((a, b) => {
      const order = sort.by === "name" ? a.name.localeCompare(b.name) : a.orders - b.orders;
      return sort.down ? -order : order;
    });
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

  // Names start from A, numbers from the biggest one. Another press turns the order over.
  function sortBy(by: Sort) {
    setSort((now) => ({ by, down: now.by === by ? !now.down : by === "orders" }));
    move(1);
  }

  function remove() {
    setCustomers((all) => all.filter(({ id }) => !selected.includes(id)));
    onDelete?.(selected);
    move(1);
  }

  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 @3xl:p-6">
        <header className="flex items-center justify-between gap-3">
          <Heading size={3}>{heading}</Heading>
          <Button onClick={onAdd}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Add
          </Button>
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
          {selected.length > 0 && (
            <Button
              variant="danger"
              aria-label={`Delete ${selected.length} selected`}
              onClick={remove}
              className="ml-auto"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2.5 4.5h11M6 4.5v-2h4v2M4 4.5l.5 9h7l.5-9M6.75 7v4M9.25 7v4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="hidden @xl:inline">Delete</span>
            </Button>
          )}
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
              <SortHead by="name" sort={sort} onSort={sortBy}>
                Customer
              </SortHead>
              <th>Status</th>
              <SortHead by="orders" sort={sort} onSort={sortBy} className="hidden text-right @md:table-cell">
                Orders
              </SortHead>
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
                <td className="hidden text-right tabular-nums @md:table-cell">{orders}</td>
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

function SortHead({
  by,
  sort,
  onSort,
  className,
  children,
}: {
  by: Sort;
  sort: { by: Sort; down: boolean };
  onSort: (by: Sort) => void;
  className?: string;
  children: string;
}) {
  const active = sort.by === by;

  return (
    <th
      aria-sort={active ? (sort.down ? "descending" : "ascending") : undefined}
      className={className}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onSort(by)}
        className={twMerge("group -mx-2.5 -my-1 text-sm font-semibold", by === "orders" && "flex-row-reverse")}
      >
        {children}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={twMerge(
            "size-3.5 text-muted",
            active ? sort.down && "rotate-180" : "opacity-0 group-hover:opacity-60",
          )}
        >
          <path
            d="M8 12.5v-9M4.5 7 8 3.5 11.5 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Button>
    </th>
  );
}
