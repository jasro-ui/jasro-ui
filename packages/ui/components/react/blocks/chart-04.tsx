"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { AreaChart } from "../chart";
import { Toggle, ToggleGroup } from "../toggle-group";

// An example: put the numbers of your weeks here.
const example = [
  { week: "Oct 6", revenue: 8200, orders: 214, visits: 5100 },
  { week: "Oct 13", revenue: 7900, orders: 205, visits: 5400 },
  { week: "Oct 20", revenue: 9100, orders: 238, visits: 5900 },
  { week: "Oct 27", revenue: 9600, orders: 251, visits: 5700 },
  { week: "Nov 3", revenue: 9300, orders: 246, visits: 6200 },
  { week: "Nov 10", revenue: 10800, orders: 282, visits: 6900 },
  { week: "Nov 17", revenue: 11200, orders: 291, visits: 6600 },
  { week: "Nov 24", revenue: 14600, orders: 388, visits: 9800 },
  { week: "Dec 1", revenue: 12100, orders: 316, visits: 8100 },
  { week: "Dec 8", revenue: 12900, orders: 334, visits: 8400 },
  { week: "Dec 15", revenue: 15300, orders: 402, visits: 9600 },
  { week: "Dec 22", revenue: 13700, orders: 361, visits: 9100 },
];


const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat("en-US");

// Every line is a button above the chart. The key is a field of the data.
const metrics = [
  { key: "revenue", label: "Revenue", format: money.format },
  { key: "orders", label: "Orders", format: number.format },
  { key: "visits", label: "Visits", format: number.format },
] as const;

export interface Chart04Props extends Omit<ComponentProps<"div">, "children"> {
  data?: typeof example;
}

/** One chart for a few numbers: press a number above to see how it changed. */
export function Chart04({ data = example, className, ...props }: Chart04Props) {
  const [active, setActive] = useState<(typeof metrics)[number]>(metrics[0]);

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-5 p-4 @xl:p-6">
        <ToggleGroup
          aria-label="What to show"
          value={[active.key]}
          onValueChange={([key]) => setActive(metrics.find((metric) => metric.key === key) ?? active)}
          className="grid w-full grid-cols-3"
        >
          {metrics.map((metric) => (
            <Toggle
              key={metric.key}
              value={metric.key}
              className="h-auto flex-col items-start gap-0 py-2 @xl:px-4 pointer-coarse:h-auto"
            >
              <span className="text-xs text-muted @xl:text-sm">{metric.label}</span>
              <span className="text-lg/7 font-semibold text-fg @xl:text-2xl/8">
                {metric.format(data.at(-1)?.[metric.key] ?? 0)}
              </span>
            </Toggle>
          ))}
        </ToggleGroup>
        <AreaChart
          data={data}
          x="week"
          series={[active]}
          format={active.format}
          className="h-72"
        />
      </Card>
    </div>
  );
}
