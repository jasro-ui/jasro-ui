"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { BarChart } from "../chart";
import { Odometer } from "../odometer";
import { Toggle, ToggleGroup } from "../toggle-group";
import { Heading, Text } from "../typography";

// An example: put your own numbers here.
const example = {
  week: [
    { name: "Mon", visits: 820 },
    { name: "Tue", visits: 932 },
    { name: "Wed", visits: 1101 },
    { name: "Thu", visits: 964 },
    { name: "Fri", visits: 1290 },
    { name: "Sat", visits: 640 },
    { name: "Sun", visits: 580 },
  ],
  year: [
    { name: "Jan", visits: 18200 },
    { name: "Feb", visits: 17400 },
    { name: "Mar", visits: 21900 },
    { name: "Apr", visits: 23100 },
    { name: "May", visits: 22600 },
    { name: "Jun", visits: 25800 },
    { name: "Jul", visits: 24300 },
    { name: "Aug", visits: 26700 },
    { name: "Sep", visits: 29500 },
    { name: "Oct", visits: 31200 },
    { name: "Nov", visits: 30400 },
    { name: "Dec", visits: 33800 },
  ],
};

export interface Chart02Props extends Omit<ComponentProps<"div">, "children"> {
  data?: Record<"week" | "year", { name: string; visits: number }[]>;
}

/** Visits as bars, for a week or a year. */
export function Chart02({ data = example, className, ...props }: Chart02Props) {
  const [period, setPeriod] = useState<"week" | "year">("week");
  const total = data[period].reduce((sum, { visits }) => sum + visits, 0);

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-5 p-4 @xl:p-6">
        <header className="flex items-start justify-between gap-3">
          <div>
            <Heading size={3}>
              <Odometer value={total} /> visits
            </Heading>
            <Text size="sm" muted>
              {period === "week" ? "The last 7 days" : "The last 12 months"}
            </Text>
          </div>
          <ToggleGroup
            aria-label="Period"
            value={[period]}
            onValueChange={([next]) => next && setPeriod(next === "year" ? "year" : "week")}
          >
            <Toggle value="week">Week</Toggle>
            <Toggle value="year">Year</Toggle>
          </ToggleGroup>
        </header>
        <BarChart data={data[period]} x="name" series={[{ key: "visits", label: "Visits" }]} />
      </Card>
    </div>
  );
}
