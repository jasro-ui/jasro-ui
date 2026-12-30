import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Card } from "../card";
import { Progress } from "../progress";

export interface Stats04Goal {
  title: string;
  now: number;
  goal: number;
  /** How to write the numbers, for example with a currency. */
  format?: (value: number) => string;
  /** When it ends, for example "9 days left". */
  time?: string;
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat("en-US");

const example: Stats04Goal[] = [
  { title: "Revenue", now: 12080, goal: 15000, format: money.format, time: "9 days left" },
  { title: "New customers", now: 64, goal: 60, time: "9 days left" },
  { title: "Reviews", now: 37, goal: 100, time: "9 days left" },
];

export interface Stats04Props extends Omit<ComponentProps<"div">, "children"> {
  goals?: Stats04Goal[];
}

/** Goals of the month: how much is done and how much is left. */
export function Stats04({ goals = example, className, ...props }: Stats04Props) {
  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <ul className="grid grid-cols-1 gap-3 @2xl:grid-cols-3">
        {goals.map(({ title, now, goal, format = number.format, time }) => {
          const percent = Math.round((now / goal) * 100);
          const isDone = now >= goal;
          return (
            <li key={title}>
              <Card className="grid gap-4 p-4 @2xl:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm text-muted">{title}</span>
                  <Badge variant={isDone ? "primary" : "soft"}>{isDone ? "Done" : `${percent}%`}</Badge>
                </div>
                <p className="flex items-baseline gap-1.5">
                  <span className="text-3xl/8 font-semibold tracking-tight">{format(now)}</span>
                  <span className="text-sm text-muted">of {format(goal)}</span>
                </p>
                <Progress value={Math.min(100, percent)} aria-label={title} />
                <p className="flex justify-between gap-2 text-xs text-muted">
                  <span>
                    {isDone ? `${format(now - goal)} above the goal` : `${format(goal - now)} to go`}
                  </span>
                  {time}
                </p>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
