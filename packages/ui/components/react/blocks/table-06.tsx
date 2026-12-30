"use client";

import { type ComponentProps, Fragment, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Table } from "../table";
import { Tab, Tabs, TabsList } from "../tabs";
import { Heading } from "../typography";

export interface Table06Day {
  date: string;
  /** Money that came in is above zero, money that went out is below. */
  items: { id: number; name: string; text: string; sum: number }[];
}

const example: Table06Day[] = [
  {
    date: "Today",
    items: [
      { id: 6, name: "Timur Aliev", text: "Order 1023", sum: 120.5 },
      { id: 5, name: "Green Post", text: "Delivery", sum: -14.2 },
    ],
  },
  {
    date: "Yesterday",
    items: [
      { id: 4, name: "Daniel Kim", text: "Order 1021", sum: 64 },
      { id: 3, name: "Clay Works", text: "New vases", sum: -380 },
      { id: 2, name: "Malika Yusupova", text: "Order 1022", sum: 88 },
    ],
  },
  { date: "December 27", items: [{ id: 1, name: "Olga Petrova", text: "Order 1020", sum: 32 }] },
];

const filters = {
  All: () => true,
  Income: (sum: number) => sum > 0,
  Spending: (sum: number) => sum < 0,
};

export interface Table06Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  days?: Table06Day[];
}

/** Money by days: what came in and what went out, with the sum of every day. */
export function Table06({ heading = "Money", days = example, className, ...props }: Table06Props) {
  const [filter, setFilter] = useState<keyof typeof filters>("All");
  const shown = days
    .map(({ date, items }) => ({ date, items: items.filter(({ sum }) => filters[filter](sum)) }))
    .filter(({ items }) => items.length > 0);

  return (
    <div className={twMerge("@container grid w-full gap-3 text-fg", className)} {...props}>
      <header className="flex items-center justify-between gap-3">
        <Heading level={3} size={4}>
          {heading}
        </Heading>
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList aria-label="What to show">
            {Object.keys(filters).map((name) => (
              <Tab key={name} value={name}>
                {name}
              </Tab>
            ))}
          </TabsList>
        </Tabs>
      </header>
      <Table>
        <tbody>
          {shown.map(({ date, items }) => (
            <Fragment key={date}>
              <tr className="bg-faint text-xs text-muted">
                <th scope="rowgroup" className="py-2">
                  {date}
                </th>
                <td className="py-2 text-right tabular-nums">
                  {signed(items.reduce((total, { sum }) => total + sum, 0))}
                </td>
              </tr>
              {items.map(({ id, name, text, sum }) => (
                <tr key={id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar name={name} aria-hidden="true" />
                      <div>
                        <p className="font-medium">{name}</p>
                        <p className="text-muted">{text}</p>
                      </div>
                    </div>
                  </td>
                  <td
                    className={twMerge(
                      "text-right font-medium whitespace-nowrap tabular-nums",
                      sum < 0 && "text-muted",
                    )}
                  >
                    {signed(sum)}
                  </td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** +$64.00 or −$14.20. */
const signed = (sum: number) => `${sum < 0 ? "−" : "+"}${money.format(Math.abs(sum))}`;
