import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Card } from "../card";
import { Progress } from "../progress";
import { Heading } from "../typography";

// An example: put the steps of your shop here.
const example = [
  { name: "Visited the site", people: 12400 },
  { name: "Opened a product", people: 7300 },
  { name: "Put it in the cart", people: 2650 },
  { name: "Started to pay", people: 1480 },
  { name: "Paid", people: 1120 },
];

export interface Chart08Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  /** From the first step to the last one. */
  steps?: { name: string; people: number }[];
}

/** The way to a purchase: how many people reach each step, and where most of them leave. */
export function Chart08({
  heading = "Way to a purchase",
  steps = example,
  className,
  ...props
}: Chart08Props) {
  const all = steps[0]?.people ?? 0;
  // The share of people that every step loses, in percent.
  const losses = steps.map(({ people }, index) => 100 - percent(people, steps[index - 1]?.people ?? people));
  const worst = Math.max(...losses);

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid gap-5 p-4 @xl:p-6">
        <Heading size={4}>{heading}</Heading>
        <ol className="grid gap-5">
          {steps.map(({ name, people }, index) => (
            <li key={name}>
              <Progress
                value={percent(people, all)}
                showValue
                label={
                  <span className="flex items-center gap-2">
                    {name}
                    <span className="font-normal text-muted">{people.toLocaleString("en-US")}</span>
                    {index > 0 && (
                      <Badge variant={losses[index] === worst ? "danger" : "outline"}>
                        −{losses[index]}%
                      </Badge>
                    )}
                  </span>
                }
              />
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0);
