import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Card } from "../card";
import { SmallChart } from "../chart";

export interface Stats01Item {
  title: string;
  value: string;
  /** In percent. A minus means that the number fell. */
  change: number;
  /** Numbers for the small chart, from the oldest to the newest. */
  history: number[];
  icon?: ReactNode;
  /** For refunds or mistakes: here a fall is good. */
  lessIsBetter?: boolean;
}

const example: Stats01Item[] = [
  {
    title: "Revenue",
    value: "$12,480",
    change: 8,
    history: [62, 58, 70, 66, 74, 71, 80, 78, 86, 92],
    icon: <Icon path="M8 2v12M11 4.75H6.5a2 2 0 0 0 0 4h3a2 2 0 0 1 0 4H5" />,
  },
  {
    title: "Orders",
    value: "324",
    change: 12,
    history: [21, 24, 22, 27, 25, 29, 28, 31, 30, 34],
    icon: <Icon path="M3 5h10l-.75 8.5h-8.5ZM5.5 5a2.5 2.5 0 0 1 5 0" />,
  },
  {
    title: "New customers",
    value: "58",
    change: -3,
    history: [9, 8, 9, 7, 8, 6, 7, 6, 5, 6],
    icon: <Icon path="M8 8a2.75 2.75 0 1 0 0-5.5A2.75 2.75 0 0 0 8 8ZM2.75 13.5a5.25 5.25 0 0 1 10.5 0" />,
  },
  {
    title: "Refunds",
    value: "4",
    change: -20,
    history: [8, 7, 9, 6, 7, 5, 6, 5, 5, 4],
    icon: <Icon path="M5.5 3 2.5 6l3 3M2.5 6h7a4 4 0 0 1 0 8H6" />,
    lessIsBetter: true,
  },
];

export interface Stats01Props extends Omit<ComponentProps<"div">, "children"> {
  items?: Stats01Item[];
  /** What the change is counted from. */
  period?: string;
}

/** The main numbers in cards: an icon, the change and a small chart. */
export function Stats01({
  items = example,
  period = "from last month",
  className,
  ...props
}: Stats01Props) {
  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <dl className="grid grid-cols-1 gap-3 @md:grid-cols-2 @5xl:grid-cols-4">
        {items.map(({ title, value, change, history, icon, lessIsBetter = false }) => {
          const isBad = change < 0 !== lessIsBetter && change !== 0;
          return (
            <Card key={title} className="grid gap-3 p-4">
              <dt className="flex items-center gap-2 text-sm text-muted">
                {icon}
                {title}
              </dt>
              <dd className="flex items-end justify-between gap-3">
                <span className="text-3xl/8 font-semibold tracking-tight">{value}</span>
                <SmallChart values={history} className={isBad ? "text-danger" : undefined} />
              </dd>
              <dd className="flex items-center gap-2 text-xs text-muted">
                <Badge variant={isBad ? "danger" : "soft"}>
                  {change < 0 ? "−" : "+"}
                  {Math.abs(change)}%
                </Badge>
                {period}
              </dd>
            </Card>
          );
        })}
      </dl>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
