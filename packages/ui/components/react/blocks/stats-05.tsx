"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Card } from "../card";
import { AreaChart, PieChart, SmallChart } from "../chart";

// An example: put your own numbers here.
const example = {
  revenue: [
    { month: "Jan", money: 6200 },
    { month: "Feb", money: 5800 },
    { month: "Mar", money: 7400 },
    { month: "Apr", money: 7100 },
    { month: "May", money: 8600 },
    { month: "Jun", money: 8200 },
    { month: "Jul", money: 9500 },
    { month: "Aug", money: 10400 },
    { month: "Sep", money: 12480 },
  ],
  visits: [410, 380, 450, 470, 440, 520, 560, 540, 610, 640],
  devices: [
    { label: "Phone", value: 61 },
    { label: "Computer", value: 32 },
    { label: "Tablet", value: 7 },
  ],
};

export interface Stats05Props extends Omit<ComponentProps<"div">, "children"> {
  data?: typeof example;
}

/** One big number with its chart, and two small cards next to it: a whole overview in one block. */
export function Stats05({ data = example, className, ...props }: Stats05Props) {
  const { revenue, visits, devices } = data;

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <div className="grid grid-cols-1 gap-3 @3xl:grid-cols-3">
        <Card className="grid grid-cols-1 content-between gap-4 p-4 @3xl:col-span-2 @3xl:row-span-2 @3xl:p-5">
          <Figure
            title="Revenue"
            value={money.format(revenue.at(-1)?.money ?? 0)}
            change={changeOf(revenue.map((item) => item.money))}
            large
          />
          <AreaChart
            data={revenue}
            x="month"
            series={[{ key: "money", label: "Revenue" }]}
            format={money.format}
          />
        </Card>
        <Card className="grid content-between gap-4 p-4 @3xl:p-5">
          <Figure title="Visits today" value={`${visits.at(-1) ?? 0}`} change={changeOf(visits)} />
          <SmallChart values={visits} className="h-auto w-full" />
        </Card>
        <Card className="grid grid-cols-1 gap-3 p-4 @3xl:p-5">
          <span className="text-sm text-muted">Devices</span>
          <PieChart data={devices} format={(value) => `${value}%`} className="h-40" />
        </Card>
      </div>
    </div>
  );
}

function Figure({
  title,
  value,
  change,
  large = false,
}: {
  title: string;
  value: string;
  change: number;
  large?: boolean;
}) {
  return (
    <div className="grid gap-1">
      <span className="text-sm text-muted">{title}</span>
      <span className="flex items-center gap-2">
        <span className={twMerge("text-3xl/9 font-semibold tracking-tight", large && "@xl:text-5xl/13")}>
          {value}
        </span>
        <Badge variant={change < 0 ? "danger" : "soft"}>
          {change < 0 ? "−" : "+"}
          {Math.abs(change)}%
        </Badge>
      </span>
    </div>
  );
}

/** The last number next to the one before it, in percent. */
function changeOf(values: number[]) {
  const [before = 0, last = 0] = values.slice(-2);
  return before ? Math.round((last / before - 1) * 100) : 0;
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
