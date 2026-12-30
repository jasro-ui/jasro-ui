"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Card } from "../card";
import { LineChart } from "../chart";
import { Text } from "../typography";

// An example: the money of each day. This month is not over yet.
const lastMonthExample = [
  410, 380, 520, 460, 390, 610, 580, 420, 400, 470, 450, 510, 640, 600, 430, 410, 480, 500, 470,
  620, 590, 440, 420, 460, 540, 490, 660, 610, 450, 430, 480,
];
const thisMonthExample = [
  450, 430, 540, 490, 620, 640, 470, 440, 500, 520, 560, 690, 660, 480, 460, 530, 550, 600, 720,
  710, 520, 500,
];

export interface Chart01Props extends Omit<ComponentProps<"div">, "children"> {
  /** The money of each day of this month, up to today. */
  thisMonth?: number[];
  /** The same for the whole last month. */
  lastMonth?: number[];
  /** How much you want to have at the end of the month. */
  plan?: number;
  daysInMonth?: number;
}

/** The month against its plan: the money so far, a forecast, and the last month next to it. */
export function Chart01({
  thisMonth = thisMonthExample,
  lastMonth = lastMonthExample,
  plan = 15000,
  daysInMonth = 31,
  className,
  ...props
}: Chart01Props) {
  const today = thisMonth.length;
  const total = sum(thisMonth);
  const perDay = total / today;
  const planDay = Math.ceil(plan / perDay);

  const data = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    return {
      day,
      thisMonth: day <= today ? sum(thisMonth.slice(0, day)) : undefined,
      forecast: day >= today ? Math.round(perDay * day) : undefined,
      lastMonth: day <= lastMonth.length ? sum(lastMonth.slice(0, day)) : undefined,
      plan,
    };
  });

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-5 p-4 @xl:p-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Text size="sm" muted>
              Revenue this month
            </Text>
            <p className="flex items-baseline gap-2">
              <span className="text-3xl/10 font-semibold">{money.format(total)}</span>
              <span className="text-sm text-muted">{Math.round((total / plan) * 100)}% of the plan</span>
            </p>
          </div>
          <Badge variant="soft">
            {planDay <= daysInMonth ? `The plan is done by day ${planDay}` : "Behind the plan"}
          </Badge>
        </header>
        <LineChart
          data={data}
          x="day"
          series={[
            { key: "thisMonth", label: "This month" },
            { key: "forecast", label: "Forecast", color: "var(--color-primary)", dashed: true },
            { key: "lastMonth", label: "Last month", color: "var(--color-field)" },
            { key: "plan", label: "Plan", color: "var(--color-danger)", dashed: true },
          ]}
          format={money.format}
          className="h-72"
        />
      </Card>
    </div>
  );
}

const sum = (numbers: number[]) => numbers.reduce((total, number) => total + number, 0);

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
