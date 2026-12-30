"use client";

import { type ComponentProps, Fragment, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Button } from "../button";
import { Table } from "../table";
import { Heading } from "../typography";

export interface Table03Order {
  id: number;
  name: string;
  status: string;
  address: string;
  products: { name: string; count: number; price: number }[];
}

const example: Table03Order[] = [
  {
    id: 1024,
    name: "Aziza Karimova",
    status: "On the way",
    address: "12 Green Street, Tashkent",
    products: [
      { name: "Desk lamp", count: 1, price: 40 },
      { name: "Morning mug", count: 2, price: 22 },
    ],
  },
  {
    id: 1023,
    name: "Timur Aliev",
    status: "Packing",
    address: "5 Lake Road, Samarkand",
    products: [
      { name: "Oak shelf", count: 1, price: 96 },
      { name: "Clay vase", count: 1, price: 32 },
      { name: "Wool blanket", count: 1, price: 70 },
    ],
  },
  {
    id: 1022,
    name: "Malika Yusupova",
    status: "Delivered",
    address: "31 Garden Lane, Bukhara",
    products: [{ name: "Morning mug", count: 4, price: 22 }],
  },
];

export interface Table03Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  orders?: Table03Order[];
}

/** Rows that open: under an order there are its products and the address. */
export function Table03({
  heading = "Deliveries",
  orders = example,
  className,
  ...props
}: Table03Props) {
  const [opened, setOpened] = useState<number[]>(orders.slice(0, 1).map(({ id }) => id));

  function toggle(id: number) {
    setOpened((all) => (all.includes(id) ? all.filter((item) => item !== id) : [...all, id]));
  }

  return (
    <div className={twMerge("@container grid w-full gap-3 text-fg", className)} {...props}>
      <Heading level={3} size={4}>
        {heading}
      </Heading>
      <Table>
        <thead>
          <tr>
            <th className="relative w-8 pr-0">
              <span className="sr-only">Open</span>
            </th>
            <th className="hidden @md:table-cell">Order</th>
            <th>Customer</th>
            <th>Status</th>
            <th className="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ id, name, status, address, products }) => {
            const isOpen = opened.includes(id);
            const total = products.reduce((sum, { count, price }) => sum + count * price, 0);
            return (
              <Fragment key={id}>
                <tr>
                  <td className="pr-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconOnly
                      aria-label={`Products of the order ${id}`}
                      aria-expanded={isOpen}
                      onClick={() => toggle(id)}
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className={twMerge(
                          "transition-[rotate] duration-(--jasro-speed) motion-reduce:transition-none",
                          isOpen && "rotate-90",
                        )}
                      >
                        <path
                          d="m6 4 4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Button>
                  </td>
                  <td className="hidden text-muted tabular-nums @md:table-cell">{id}</td>
                  <td className="font-medium">{name}</td>
                  <td>
                    <Badge variant={status === "Delivered" ? "soft" : "outline"}>{status}</Badge>
                  </td>
                  <td className="text-right font-medium tabular-nums">{money.format(total)}</td>
                </tr>
                {isOpen && (
                  <tr className="bg-faint">
                    <td colSpan={5} className="py-4 @md:pl-13">
                      <ul className="grid gap-2">
                        {products.map((product) => (
                          <li key={product.name} className="flex gap-3 tabular-nums">
                            <span className="flex-1">{product.name}</span>
                            <span className="text-muted">
                              {product.count} × {money.format(product.price)}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-muted">{address}</p>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
