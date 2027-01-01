"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { ReactNode } from "react";
import { Odometer } from "../../odometer";
import { Heading } from "../../typography";
import { StageIcon } from "./stage-icon";
import { type Column, columns, type Task } from "./tasks";

interface TaskListProps {
  name: Column;
  tasks: Task[];
  children: (task: Task) => ReactNode;
}

export function TaskList({ name, tasks, children }: TaskListProps) {
  const { setNodeRef } = useDroppable({ id: name });

  return (
    <section
      ref={setNodeRef}
      aria-label={name}
      className="grid gap-2 rounded-(--jasro-radius-xl) bg-soft p-2"
    >
      <div className="flex items-center gap-2 px-2 py-1">
        <StageIcon value={columns[name]} />
        <Heading level={3} size={4} className="text-sm/6">
          {name}
        </Heading>
        <Odometer value={tasks.length} className="text-sm text-muted" />
      </div>
      <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
        {tasks.map(children)}
      </SortableContext>
      {tasks.length === 0 && (
        <p className="px-2 py-6 text-center text-sm text-muted">No tasks</p>
      )}
    </section>
  );
}
