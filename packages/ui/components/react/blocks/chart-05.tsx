"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { chartColors, PieChart } from "../chart";
import { Odometer } from "../odometer";
import { Heading } from "../typography";

// An example: the biggest part goes first.
const example = [
  { label: "Rent", value: 1240 },
  { label: "Food", value: 680 },
  { label: "Transport", value: 310 },
  { label: "Clothes", value: 220 },
  { label: "Other", value: 150 },
];

export interface Chart05Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  data?: { label: string; value: number }[];
}

/** A ring and a list next to it. Point at a row, and the ring shows only this part. */
export function Chart05({
  heading = "Spending in December",
  data = example,
  className,
  ...props
}: Chart05Props) {
  const [active, setActive] = useState<string | null>(null);
  const total = data.reduce((sum, { value }) => sum + value, 0);
  const shown = data.find(({ label }) => label === active) ?? { label: "in total", value: total };

  const parts = data.map((part, index) => ({
    ...part,
    color: active && active !== part.label ? "var(--color-soft)" : chartColors[index],
  }));

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-5 p-4 @xl:p-6">
        <Heading size={4}>{heading}</Heading>
        <div className="grid items-center gap-6 @xl:grid-cols-[14rem_1fr] @xl:gap-8">
          <PieChart data={parts} format={money.format} legend={false} className="mx-auto h-56 max-w-56">
            <Odometer value={money.format(shown.value)} className="text-2xl/8 font-semibold" />
            <span className="text-xs text-muted">{shown.label}</span>
          </PieChart>
          <ul onPointerLeave={() => setActive(null)}>
            {data.map(({ label, value }, index) => (
              <li key={label}>
                <Button
                  variant="ghost"
                  onPointerEnter={() => setActive(label)}
                  onFocus={() => setActive(label)}
                  onBlur={() => setActive(null)}
                  className="w-full gap-3 tabular-nums"
                >
                  <span
                    style={{ backgroundColor: chartColors[index] }}
                    className="size-2.5 rounded-[3px]"
                  />
                  <span className="font-medium">{label}</span>
                  <span className="ml-auto">{money.format(value)}</span>
                  <span className="w-9 text-right text-muted">
                    {Math.round((value / total) * 100)}%
                  </span>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
