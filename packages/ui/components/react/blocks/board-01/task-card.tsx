"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../../button";
import { Card } from "../../card";
import { Checkbox } from "../../checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../../dialog";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../../dropdown";
import { Icon } from "./icon";
import { StageIcon } from "./stage-icon";
import { TaskInfo, TaskText } from "./task-info";
import { type Column, columns, names, type Task } from "./tasks";

interface TaskCardProps {
  task: Task;
  onChange: (task: Task) => void;
  onMove: (column: Column) => void;
  onDelete: () => void;
}

export function TaskCard({ task, onChange, onMove, onDelete }: TaskCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    attributes: { role: "group" },
  });

  return (
    // The menu and the window are next to the card, so their clicks do not reach it.
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className="relative"
    >
      <Card
        {...attributes}
        {...listeners}
        aria-label={task.title}
        data-dragging={isDragging || undefined}
        onClick={() => setIsOpen(true)}
        className={twMerge(
          "grid cursor-grab touch-manipulation gap-3 bg-bg p-3 select-none focus-visible:outline-2 focus-visible:outline-primary",
          isDragging && "opacity-40",
        )}
      >
        <TaskText task={task} />
      </Card>
      <Dropdown>
        <DropdownTrigger
          aria-label={`Move: ${task.title}`}
          render={<Button variant="ghost" size="xs" iconOnly className="absolute top-3 right-3" />}
        >
          <Icon d="M3.5 8h.01M8 8h.01M12.5 8h.01" className="stroke-[2.5]" />
        </DropdownTrigger>
        <DropdownContent align="end">
          <DropdownItem onClick={() => setIsOpen(true)}>
            <Icon d="M6.5 3H3v10h10V9.5M9.5 3H13v3.5M13 3 7.5 8.5" />
            Open
          </DropdownItem>
          <DropdownSeparator />
          {names
            .filter((name) => name !== task.column)
            .map((name) => (
              <DropdownItem key={name} onClick={() => onMove(name)}>
                <StageIcon value={columns[name]} />
                Move to “{name}”
              </DropdownItem>
            ))}
          <DropdownSeparator />
          <DropdownItem variant="danger" onClick={onDelete}>
            <Icon d="M2.5 4.5h11M6 4.5v-2h4v2M4 4.5l.5 9h7l.5-9M6.75 7v4M9.25 7v4" />
            Delete
          </DropdownItem>
        </DropdownContent>
      </Dropdown>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="grid gap-4">
          <div>
            <DialogTitle>{task.title}</DialogTitle>
            {task.text && <DialogDescription>{task.text}</DialogDescription>}
          </div>
          <TaskInfo task={task} />
          {task.steps?.map((step) => (
            <label key={step.text} className="flex cursor-pointer items-center gap-3 text-sm">
              <Checkbox
                checked={step.isDone}
                onChange={(event) => {
                  const next = { ...step, isDone: event.target.checked };
                  const steps = task.steps?.map((item) => (item === step ? next : item));
                  onChange({ ...task, steps });
                }}
              />
              <span className={step.isDone ? "text-muted line-through" : ""}>{step.text}</span>
            </label>
          ))}
        </DialogContent>
      </Dialog>
    </div>
  );
}
