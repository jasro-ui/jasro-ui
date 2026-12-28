"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { Progress } from "../progress";
import { Toggle, ToggleGroup } from "../toggle-group";
import { Heading, Text } from "../typography";

type Period = "week" | "year";

// An example: put your own numbers here.
const visits: Record<Period, { label: string; value: number }[]> = {
  week: [
    { label: "Mon", value: 820 },
    { label: "Tue", value: 932 },
    { label: "Wed", value: 1101 },
    { label: "Thu", value: 964 },
    { label: "Fri", value: 1290 },
    { label: "Sat", value: 640 },
    { label: "Sun", value: 580 },
  ],
  year: [
    { label: "Jan", value: 18200 },
    { label: "Feb", value: 17400 },
    { label: "Mar", value: 21900 },
    { label: "Apr", value: 23100 },
    { label: "May", value: 22600 },
    { label: "Jun", value: 25800 },
    { label: "Jul", value: 24300 },
    { label: "Aug", value: 26700 },
    { label: "Sep", value: 29500 },
    { label: "Oct", value: 31200 },
    { label: "Nov", value: 30400 },
    { label: "Dec", value: 33800 },
  ],
};

const sources = [
  { title: "Search", percent: 46 },
  { title: "Direct", percent: 27 },
  { title: "Social networks", percent: 18 },
  { title: "Other sites", percent: 9 },
];

const pages = [
  { path: "/", visits: 2840 },
  { path: "/pricing", visits: 1312 },
  { path: "/docs", visits: 1105 },
  { path: "/blog/how-we-work", visits: 640 },
];

const number = new Intl.NumberFormat("en-US");

// 18,200 as 18K: it has to fit above a narrow bar.
const short = new Intl.NumberFormat("en-US", { notation: "compact" });

/** Visits as a bar chart, where people come from and which pages they open. */
export function DashboardAnalytics({
  className,
  ...props
}: Omit<ComponentProps<"div">, "children">) {
  const [period, setPeriod] = useState<Period>("week");
  const data = visits[period];
  const max = Math.max(...data.map(({ value }) => value));
  const total = data.reduce((sum, { value }) => sum + value, 0);

  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 @3xl:p-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Heading size={3}>Visits</Heading>
          <ToggleGroup
            aria-label="Period"
            value={[period]}
            onValueChange={([next]) => next && setPeriod(next as Period)}
          >
            <Toggle value="week">Week</Toggle>
            <Toggle value="year">Year</Toggle>
          </ToggleGroup>
        </header>

        <Card className="grid gap-6 p-4 @3xl:p-6">
          <div>
            <p className="text-3xl/9 font-semibold tabular-nums">{number.format(total)}</p>
            <Text size="sm" muted>
              {period === "week" ? "in the last 7 days" : "in the last 12 months"}
            </Text>
          </div>
          <ol className="flex h-56 gap-1 @3xl:gap-3">
            {data.map(({ label, value }) => (
              <li key={label} className="group flex min-w-0 flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-xs whitespace-nowrap text-muted tabular-nums">
                    {short.format(value)}
                  </span>
                  <div
                    style={{ height: `${(value / max) * 85}%` }}
                    className="w-full max-w-12 rounded-t-(--jasro-radius-sm) bg-primary transition-[height,opacity] duration-(--jasro-speed-slow) ease-(--jasro-ease) group-hover:opacity-80 motion-reduce:transition-none"
                  />
                </div>
                <span className="text-xs text-muted">{label}</span>
              </li>
            ))}
          </ol>
        </Card>

        <div className="grid gap-4 @3xl:grid-cols-2">
          <Card className="grid content-start gap-4 p-4 @3xl:p-6">
            <Heading level={3} size={4}>
              Where people come from
            </Heading>
            {sources.map(({ title, percent }) => (
              <Progress key={title} label={title} value={percent} showValue />
            ))}
          </Card>
          <Card className="grid content-start gap-4 p-4 @3xl:p-6">
            <Heading level={3} size={4}>
              Popular pages
            </Heading>
            <ol className="grid divide-y divide-line text-sm">
              {pages.map(({ path, visits: count }) => (
                <li key={path} className="flex justify-between gap-4 py-2.5 first:pt-0">
                  <span className="truncate">{path}</span>
                  <span className="text-muted tabular-nums">{number.format(count)}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}
