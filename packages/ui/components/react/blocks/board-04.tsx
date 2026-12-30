import { type ComponentProps, Fragment } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Card } from "../card";
import { Progress } from "../progress";
import { Heading } from "../typography";

export interface Board04Task {
  name: string;
  person: string;
  /** The first and the last day: 2027-01-04. The same day twice is an event, it gets a mark. */
  from: string;
  to: string;
  /** From 0 to 100. */
  done: number;
}

export interface Board04Stage {
  name: string;
  tasks: Board04Task[];
}

const example: Board04Stage[] = [
  {
    name: "Design",
    tasks: [
      { name: "Sketches", person: "Aziza Karimova", from: "2027-01-04", to: "2027-01-08", done: 100 },
      { name: "Pages", person: "Aziza Karimova", from: "2027-01-07", to: "2027-01-15", done: 100 },
    ],
  },
  {
    name: "Development",
    tasks: [
      { name: "Shop", person: "Timur Aliev", from: "2027-01-11", to: "2027-01-24", done: 80 },
      { name: "Payment", person: "Daniel Kim", from: "2027-01-18", to: "2027-01-27", done: 25 },
    ],
  },
  {
    name: "Opening",
    tasks: [
      { name: "Texts", person: "Olga Petrova", from: "2027-01-14", to: "2027-01-22", done: 40 },
      { name: "Open the shop", person: "Aziza Karimova", from: "2027-01-29", to: "2027-01-29", done: 0 },
    ],
  },
];

export interface Board04Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  /** The first day of the plan, a Monday. */
  start?: string;
  weeks?: number;
  stages?: Board04Stage[];
  /** Draws a line on this day and shows which tasks are behind. */
  today?: string;
}

/** A plan by weeks and stages: when every task goes, how much is done and what is behind. */
export function Board04({
  heading = "Plan for January",
  start = "2027-01-04",
  weeks = 4,
  stages = example,
  today = "2027-01-20",
  className,
  ...props
}: Board04Props) {
  const all = stages.flatMap(({ tasks }) => tasks);
  const done = all.reduce((sum, task) => sum + task.done, 0) / Math.max(1, all.length);
  /** The place of a day on the line, in percent. */
  const at = (date: string, more = 0) =>
    Math.min(100, Math.max(0, ((daysBetween(start, date) + more) / (weeks * 7)) * 100));

  return (
    <div className={twMerge("grid w-full gap-4 text-fg", className)} {...props}>
      <header className="flex items-center justify-between gap-6">
        <Heading level={3} size={4}>
          {heading}
        </Heading>
        <div className="flex w-40 items-center gap-3 text-sm text-muted tabular-nums">
          <Progress value={done} aria-label="The whole plan" />
          {Math.round(done)}%
        </div>
      </header>
      <Card className="overflow-x-auto p-0">
        <div className="relative min-w-180 text-sm">
          {/* The weeks, their weekends and today go behind all the rows. */}
          <div className="absolute inset-y-0 right-0 left-44 flex">
            {Array.from({ length: weeks }, (_, week) => (
              <div key={week} className="relative flex-1 border-l border-line">
                <p className="flex h-10 items-center px-3 text-xs text-muted">
                  {day.format(Date.parse(start) + week * 7 * DAY)}
                </p>
                <div className="absolute top-10 right-0 bottom-0 w-2/7 bg-faint" />
              </div>
            ))}
            <div className="absolute inset-y-0 w-px bg-danger" style={{ left: `${at(today, 0.5)}%` }}>
              <Badge variant="danger" className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-surface">
                Today
              </Badge>
            </div>
          </div>

          <div className="h-10" />
          {stages.map(({ name: stage, tasks }) => (
            <Fragment key={stage}>
              <p className="relative border-t border-line bg-soft text-xs font-medium">
                <span className="sticky left-0 inline-block px-4 py-1.5">{stage}</span>
              </p>
              {tasks.map((task) => (
                <div key={task.name} className="relative flex h-14 border-t border-line">
                  <div className="sticky left-0 z-1 flex w-44 shrink-0 items-center gap-3 bg-surface px-4">
                    <Avatar name={task.person} size="sm" title={task.person} />
                    <span className="truncate font-medium">{task.name}</span>
                  </div>
                  <div className="relative flex-1">
                    <div
                      className="absolute inset-y-0 grid content-center gap-1.5 px-1"
                      style={{
                        left: `${at(task.from)}%`,
                        width: `${at(task.to, 1) - at(task.from)}%`,
                      }}
                    >
                      <TaskLine task={task} today={today} />
                    </div>
                  </div>
                </div>
              ))}
            </Fragment>
          ))}
          <div className="h-9 border-t border-line" />
        </div>
      </Card>
    </div>
  );
}

function TaskLine({ task: { name, from, to, done }, today }: { task: Board04Task; today: string }) {
  if (from === to) {
    return (
      <div className="flex items-center gap-2 text-xs whitespace-nowrap text-muted">
        <span className="size-3 shrink-0 rotate-45 rounded-[2px] bg-primary" />
        {day.format(Date.parse(from))}
      </div>
    );
  }

  // How much would be done by today if the work went evenly.
  const plan = (daysBetween(from, today) / (daysBetween(from, to) + 1)) * 100;
  const isBehind = done < 100 && done < plan;

  return (
    <>
      <p className="flex items-center gap-2 text-xs whitespace-nowrap text-muted tabular-nums">
        {day.format(Date.parse(from))} – {day.format(Date.parse(to))}
        {isBehind && <span className="font-medium text-danger">Behind</span>}
      </p>
      <Progress value={done} aria-label={name} />
    </>
  );
}

const DAY = 24 * 60 * 60 * 1000;

const daysBetween = (from: string, to: string) => (Date.parse(to) - Date.parse(from)) / DAY;

// The dates have no time, so they are read and shown in the same zone.
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
