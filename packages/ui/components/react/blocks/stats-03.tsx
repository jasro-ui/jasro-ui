import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Progress } from "../progress";
import { Heading } from "../typography";

export interface Stats03Item {
  name: string;
  image?: string;
  sold: number;
  /** The money from all the sales. */
  total: number;
}

const example: Stats03Item[] = [
  { name: "Desk lamp", sold: 86, total: 3440 },
  { name: "Wool blanket", sold: 41, total: 2870 },
  { name: "Oak shelf", sold: 24, total: 2304 },
  { name: "Set of mugs", sold: 57, total: 1368 },
];

export interface Stats03Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  items?: Stats03Item[];
  /** The page with all the products. Without it there is no button. */
  allHref?: string;
}

/** What sells best: products with pictures, and a bar that compares each one with the first. */
export function Stats03({
  heading = "Popular products",
  items = example,
  allHref,
  className,
  ...props
}: Stats03Props) {
  const sorted = [...items].sort((a, b) => b.total - a.total);
  const best = sorted[0]?.total || 1;

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid gap-4 p-4 @md:p-5">
        <header className="flex items-center justify-between gap-3">
          <Heading size={4}>{heading}</Heading>
          {allHref && (
            <a href={allHref} className={buttonClass({ variant: "outline", size: "sm" })}>
              See all
            </a>
          )}
        </header>
        <ol className="grid gap-4 text-sm">
          {sorted.map(({ name, image, sold, total }, index) => (
            <li key={name} className="flex items-center gap-3">
              {image ? (
                <img
                  src={image}
                  alt=""
                  className="size-11 shrink-0 rounded-(--jasro-radius) object-cover"
                />
              ) : (
                <span className="grid size-11 shrink-0 place-items-center rounded-(--jasro-radius) bg-soft font-medium text-muted">
                  {index + 1}
                </span>
              )}
              <div className="grid min-w-0 flex-1 gap-1.5">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="truncate font-medium">{name}</span>
                  <span className="font-medium tabular-nums">{money.format(total)}</span>
                </p>
                <div className="flex items-center gap-3">
                  <Progress value={(total / best) * 100} aria-label={`${name}, next to the best one`} />
                  <span className="w-14 shrink-0 text-right text-xs text-muted tabular-nums">
                    {sold} sold
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
