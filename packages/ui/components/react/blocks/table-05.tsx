"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import { Table } from "../table";
import { Heading, Text } from "../typography";

// An example: put your own invoice here.
const example = {
  number: "INV-0042",
  date: "December 30, 2026",
  isPaid: true,
  from: { name: "Acme", address: "12 Green Street, Tashkent" },
  to: { name: "Timur Aliev", address: "5 Lake Road, Samarkand" },
  /** In percent. */
  tax: 12,
  lines: [
    { name: "Design of the site", count: 1, price: 1200 },
    { name: "Development, hours", count: 24, price: 45 },
    { name: "Hosting for a year", count: 1, price: 96 },
  ],
};

export interface Table05Props extends Omit<ComponentProps<"div">, "children"> {
  invoice?: typeof example;
}

/** An invoice that counts the sum and the tax by itself. The button prints it or saves a PDF. */
export function Table05({ invoice = example, className, ...props }: Table05Props) {
  const { number, date, isPaid, from, to, tax, lines } = invoice;
  const sum = lines.reduce((total, { count, price }) => total + count * price, 0);
  const taxSum = (sum * tax) / 100;

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-6 p-5 @xl:p-8">
        <header className="flex items-start justify-between gap-3">
          <div>
            <Heading size={3} className="flex items-center gap-2">
              Invoice {number}
              <Badge variant={isPaid ? "soft" : "danger"}>{isPaid ? "Paid" : "Not paid"}</Badge>
            </Heading>
            <Text size="sm" muted>
              {date}
            </Text>
          </div>
          <Button variant="outline" size="sm" onClick={() => print()} className="print:hidden">
            Print
          </Button>
        </header>

        <dl className="grid gap-4 text-sm @md:grid-cols-2">
          <div>
            <dt className="text-muted">From</dt>
            <dd className="font-medium">{from.name}</dd>
            <dd className="text-muted">{from.address}</dd>
          </div>
          <div>
            <dt className="text-muted">To</dt>
            <dd className="font-medium">{to.name}</dd>
            <dd className="text-muted">{to.address}</dd>
          </div>
        </dl>

        <Table>
          <thead>
            <tr>
              <th>What</th>
              <th className="text-right">Count</th>
              <th className="hidden text-right @md:table-cell">Price</th>
              <th className="text-right">Sum</th>
            </tr>
          </thead>
          <tbody>
            {lines.map(({ name, count, price }) => (
              <tr key={name} className="tabular-nums">
                <td>{name}</td>
                <td className="text-right">{count}</td>
                <td className="hidden text-right @md:table-cell">{money.format(price)}</td>
                <td className="text-right">{money.format(count * price)}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        <dl className="ml-auto grid w-full gap-2 text-sm tabular-nums @md:max-w-56">
          <div className="flex justify-between">
            <dt className="text-muted">Sum</dt>
            <dd>{money.format(sum)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Tax, {tax}%</dt>
            <dd>{money.format(taxSum)}</dd>
          </div>
          <div className="flex justify-between border-t border-line pt-2 text-base font-semibold">
            <dt>Total</dt>
            <dd>{money.format(sum + taxSum)}</dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
