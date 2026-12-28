"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import { Dropdown, DropdownContent, DropdownItem, DropdownTrigger } from "../dropdown";
import { Heading } from "../typography";

const columns = ["To do", "In progress", "Done"] as const;

type Column = (typeof columns)[number];

interface Task {
  id: number;
  title: string;
  label: string;
  person: string;
  column: Column;
}

// An example: put your own tasks here.
const example: Task[] = [
  {
    id: 1,
    title: "Draw the new icons",
    label: "Design",
    person: "Aziza Karimova",
    column: "To do",
  },
  {
    id: 2,
    title: "Write the welcome letter",
    label: "Text",
    person: "Olga Petrova",
    column: "To do",
  },
  { id: 3, title: "Pay by card", label: "Code", person: "Timur Aliev", column: "In progress" },
  {
    id: 4,
    title: "Make the search faster",
    label: "Code",
    person: "Daniel Kim",
    column: "In progress",
  },
  { id: 5, title: "Page with prices", label: "Design", person: "Aziza Karimova", column: "Done" },
];

export interface DashboardBoardProps extends Omit<ComponentProps<"div">, "children"> {
  /** Save the new column of a task here. */
  onMove?: (id: number, column: Column) => void;
}

/** Tasks in columns. A task moves with its menu, so it works from the keyboard and on a phone too. */
export function DashboardBoard({ onMove, className, ...props }: DashboardBoardProps) {
  const [tasks, setTasks] = useState(example);

  function move(id: number, column: Column) {
    setTasks((all) => all.map((task) => (task.id === id ? { ...task, column } : task)));
    onMove?.(id, column);
  }

  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 @3xl:p-6">
        <header className="flex items-center justify-between gap-3">
          <Heading size={3}>Tasks</Heading>
          <Button>New task</Button>
        </header>

        <div className="grid items-start gap-4 @3xl:grid-cols-3">
          {columns.map((column) => {
            const items = tasks.filter((task) => task.column === column);
            return (
              <section
                key={column}
                aria-label={column}
                className="grid gap-2 rounded-(--jasro-radius-xl) bg-soft p-2"
              >
                <div className="flex items-center gap-2 px-2 py-1">
                  <Heading level={3} size={4} className="text-sm/6">
                    {column}
                  </Heading>
                  <span className="text-sm text-muted tabular-nums">{items.length}</span>
                </div>
                {items.map((task) => (
                  <Card key={task.id} className="grid gap-3 bg-bg p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="pt-0.5 text-sm font-medium">{task.title}</p>
                      <Dropdown>
                        <DropdownTrigger
                          aria-label={`Move: ${task.title}`}
                          render={<Button variant="ghost" size="xs" iconOnly />}
                        >
                          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <circle cx="3.5" cy="8" r="1.25" />
                            <circle cx="8" cy="8" r="1.25" />
                            <circle cx="12.5" cy="8" r="1.25" />
                          </svg>
                        </DropdownTrigger>
                        <DropdownContent align="end">
                          {columns
                            .filter((other) => other !== column)
                            .map((other) => (
                              <DropdownItem key={other} onClick={() => move(task.id, other)}>
                                Move to “{other}”
                              </DropdownItem>
                            ))}
                        </DropdownContent>
                      </Dropdown>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="outline">{task.label}</Badge>
                      <Avatar name={task.person} size="xs" />
                    </div>
                  </Card>
                ))}
                {items.length === 0 && (
                  <p className="px-2 py-6 text-center text-sm text-muted">No tasks</p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
