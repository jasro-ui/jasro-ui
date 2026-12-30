import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { CalendarChart } from "../chart";
import { Heading } from "../typography";

// An example: a number for every day of half a year, the same way each time.
const example = Array.from({ length: 26 * 7 }, (_, day) => {
  const isWeekend = day % 7 > 4;
  return Math.max(0, Math.round((isWeekend ? 2 : 7) + Math.sin(day * 1.7) * 3 + Math.sin(day / 15) * 4));
});

export interface Chart06Props extends Omit<ComponentProps<"div">, "children"> {
  /** The first day. It has to be a Monday. */
  start?: string;
  /** A number for every day, starting from the first one. */
  values?: number[];
  /** What you count. */
  unit?: string;
}

/** Half a year of activity as a calendar, with the sum above it. */
export function Chart06({
  start = "2026-06-29",
  values = example,
  unit = "orders",
  className,
  ...props
}: Chart06Props) {
  const total = values.reduce((sum, value) => sum + value, 0);

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-4 p-4 @xl:p-6">
        <Heading size={4}>
          {total.toLocaleString("en-US")} {unit}
        </Heading>
        <CalendarChart start={start} values={values} unit={unit} />
      </Card>
    </div>
  );
}
