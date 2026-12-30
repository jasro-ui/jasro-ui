import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { SmallChart } from "../chart";
import { Heading, Text } from "../typography";

export interface Chart03Item {
  name: string;
  /** Numbers from the oldest to the newest. The last one is shown in the row. */
  values: number[];
}

const example: Chart03Item[] = [
  { name: "Search", values: [610, 640, 625, 690, 720, 705, 760, 790, 830, 815, 870, 910] },
  { name: "Direct", values: [480, 470, 495, 460, 475, 490, 470, 485, 500, 480, 490, 505] },
  { name: "Social networks", values: [210, 260, 240, 310, 290, 380, 350, 330, 410, 460, 430, 520] },
  { name: "Letters", values: [340, 320, 330, 300, 310, 280, 290, 260, 250, 255, 230, 215] },
  { name: "Other sites", values: [90, 110, 85, 120, 95, 130, 105, 125, 100, 115, 140, 120] },
];

export interface Chart03Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  description?: string;
  items?: Chart03Item[];
}

/** A list where every row has a small chart: you see at once what grows and what falls. */
export function Chart03({
  heading = "Where people come from",
  description = "Visits for a week, and how they changed in 12 weeks",
  items = example,
  className,
  ...props
}: Chart03Props) {
  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-3 p-4 @xl:p-6">
        <header>
          <Heading size={4}>{heading}</Heading>
          <Text size="sm" muted>
            {description}
          </Text>
        </header>
        <ul className="grid divide-y divide-line">
          {items.map((item) => (
            <Row key={item.name} {...item} />
          ))}
        </ul>
      </Card>
    </div>
  );
}

/** One row: the name, the small chart, the last number and its change. */
function Row({ name, values }: Chart03Item) {
  const first = values[0] ?? 0;
  const last = values.at(-1) ?? 0;
  const change = first === 0 ? 0 : Math.round((last / first - 1) * 100);
  const falls = change < 0;

  return (
    <li className="flex items-center gap-2 py-3 text-sm tabular-nums last:pb-0 @md:gap-4">
      <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
      <SmallChart values={values} className={twMerge("w-16 @md:w-24", falls && "text-danger")} />
      <span className="w-10 text-right @md:w-12">{last.toLocaleString("en-US")}</span>
      <span className={twMerge("w-12 text-right text-xs text-muted", falls && "text-danger")}>
        {falls ? "−" : "+"}
        {Math.abs(change)}%
      </span>
    </li>
  );
}
