"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Card } from "../card";
import { Odometer } from "../odometer";
import { Tab, Tabs, TabsList } from "../tabs";
import { Heading } from "../typography";

export interface Stats02Period {
  name: string;
  items: { title: string; value: string; before: string; change: number }[];
}

const example: Stats02Period[] = [
  {
    name: "Today",
    items: [
      { title: "Revenue", value: "$540", before: "$495", change: 9 },
      { title: "Orders", value: "14", before: "12", change: 17 },
      { title: "Average order", value: "$38", before: "$41", change: -7 },
    ],
  },
  {
    name: "Week",
    items: [
      { title: "Revenue", value: "$3,820", before: "$3,410", change: 12 },
      { title: "Orders", value: "98", before: "91", change: 8 },
      { title: "Average order", value: "$39", before: "$37", change: 5 },
    ],
  },
  {
    name: "Month",
    items: [
      { title: "Revenue", value: "$12,480", before: "$11,560", change: 8 },
      { title: "Orders", value: "324", before: "289", change: 12 },
      { title: "Average order", value: "$39", before: "$40", change: -3 },
    ],
  },
];

export interface Stats02Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  periods?: Stats02Period[];
  /** With false the numbers and the tabs change at once. */
  animated?: boolean;
}

/** Numbers in one row for a day, a week or a month, next to the ones before. */
export function Stats02({
  heading = "Sales",
  periods = example,
  animated = true,
  className,
  ...props
}: Stats02Props) {
  const [period, setPeriod] = useState(periods[0]?.name);
  const items = periods.find(({ name }) => name === period)?.items ?? [];

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="p-0">
        <header className="flex items-center justify-between gap-3 border-b border-line p-4 @xl:px-5">
          <Heading size={4}>{heading}</Heading>
          <Tabs animated={animated} value={period} onValueChange={setPeriod}>
            <TabsList aria-label="Period">
              {periods.map(({ name }) => (
                <Tab key={name} value={name}>
                  {name}
                </Tab>
              ))}
            </TabsList>
          </Tabs>
        </header>
        <dl className="grid divide-y divide-line @xl:grid-cols-3 @xl:divide-x @xl:divide-y-0">
          {items.map(({ title, value, before, change }) => (
            <div key={title} className="grid gap-1 p-4 @xl:p-5">
              <dt className="text-sm text-muted">{title}</dt>
              <dd className="flex items-center justify-between gap-2">
                <Odometer
                  value={value}
                  animated={animated}
                  className="text-3xl/9 font-semibold tracking-tight"
                />
                <Badge variant={change < 0 ? "danger" : "soft"}>
                  {change < 0 ? "−" : "+"}
                  {Math.abs(change)}%
                </Badge>
              </dd>
              <dd className="text-xs text-muted">was {before}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
