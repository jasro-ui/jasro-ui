"use client";

import {
  closestCorners,
  DndContext,
  type DragEndEvent,
  type DragOverEvent,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  type UniqueIdentifier,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { type ComponentProps, useId, useState } from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { Dialog, DialogContent, DialogTitle } from "../dialog";
import { Input } from "../input";
import { Heading } from "../typography";
import { Icon } from "./board-01/icon";
import { TaskCard } from "./board-01/task-card";
import { TaskText } from "./board-01/task-info";
import { TaskList } from "./board-01/task-list";
import { example, names, type Task } from "./board-01/tasks";

export type { Board01Task } from "./board-01/tasks";

export interface Board01Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  tasks?: Task[];
  /** Called after every change with the whole list: save it here. */
  onTasksChange?: (tasks: Task[]) => void;
}

/** Tasks in columns. Drag them with the mouse, a finger or the keyboard, press one to open it. */
export function Board01({
  heading = "Tasks",
  tasks: start = example,
  onTasksChange,
  className,
  ...props
}: Board01Props) {
  const [tasks, setTasks] = useState(start);
  const [isAdding, setIsAdding] = useState(false);
  // The task in the hand and the list as it was before: Escape brings it back.
  const [dragged, setDragged] = useState<{ id: UniqueIdentifier; before: Task[] }>();
  const id = useId();
  const sensors = useSensors(
    // A short way for the mouse and a short wait for a finger: clicks and scrolling still work.
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const find = (taskId?: UniqueIdentifier) => tasks.find((task) => task.id === taskId);
  const active = find(dragged?.id);

  function change(next: Task[]) {
    setTasks(next);
    onTasksChange?.(next);
  }

  // Another column: the task moves there at once, so the others make room for it.
  function onDragOver({ active: { id: taskId, rect }, over }: DragOverEvent) {
    const task = find(taskId);
    // Under the task there is another one or the column itself.
    const column = find(over?.id)?.column ?? names.find((name) => name === over?.id);
    if (!task || !over || !column || task.column === column) return;

    const rest = tasks.filter((item) => item !== task);
    const index = rest.findIndex((item) => item.id === over.id);
    const isBelow = (rect.current.translated?.top ?? 0) > over.rect.top + over.rect.height / 2;
    const to = index < 0 ? rest.length : index + Number(isBelow);
    setTasks([...rest.slice(0, to), { ...task, column }, ...rest.slice(to)]);
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    const from = tasks.findIndex((task) => task.id === active.id);
    const to = tasks.findIndex((task) => task.id === over?.id);
    if (to >= 0 && from !== to) change(arrayMove(tasks, from, to));
    else if (tasks !== dragged?.before) change(tasks);
    setDragged(undefined);
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();
    const title = String(new FormData(event.currentTarget).get("title")).trim();
    if (!title) return;
    const next = Math.max(0, ...tasks.map((task) => task.id)) + 1;
    change([{ id: next, title, column: names[0] }, ...tasks]);
    setIsAdding(false);
  };

  // What a screen reader says while a task moves.
  const say = (text: string) => (event: { active: { id: UniqueIdentifier } }) => {
    const task = find(event.active.id);
    return `${text}: ${task?.title}, ${task?.column}`;
  };
  const announcements = {
    onDragStart: say("Picked up"),
    onDragOver: say("Moved"),
    onDragEnd: say("Dropped"),
    onDragCancel: say("Moving is canceled"),
  };

  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 @3xl:p-6">
        <header className="flex items-center justify-between gap-3">
          <Heading size={3}>{heading}</Heading>
          <Button onClick={() => setIsAdding(true)}>
            <Icon d="M8 3.5v9M3.5 8h9" />
            New task
          </Button>
        </header>
        <DndContext
          id={id}
          sensors={sensors}
          collisionDetection={closestCorners}
          accessibility={{ announcements }}
          onDragStart={({ active }) => setDragged({ id: active.id, before: tasks })}
          onDragOver={onDragOver}
          onDragEnd={onDragEnd}
          onDragCancel={() => {
            if (dragged) setTasks(dragged.before);
            setDragged(undefined);
          }}
        >
          <div className="grid items-start gap-4 @3xl:grid-cols-3">
            {names.map((name) => (
              <TaskList key={name} name={name} tasks={tasks.filter(({ column }) => column === name)}>
                {(task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onChange={(next) => change(tasks.map((item) => (item === task ? next : item)))}
                    onMove={(column) =>
                      change([...tasks.filter((item) => item !== task), { ...task, column }])
                    }
                    onDelete={() => change(tasks.filter((item) => item !== task))}
                  />
                )}
              </TaskList>
            ))}
          </div>
          {/* The task in the hand. In body nothing cuts it off at the edge of a column. */}
          {active &&
            createPortal(
              <DragOverlay dropAnimation={null}>
                <Card className="grid cursor-grabbing gap-3 bg-bg p-3 shadow-lg shadow-black/15">
                  <TaskText task={active} />
                </Card>
              </DragOverlay>,
              document.body,
            )}
        </DndContext>

        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogContent>
            <DialogTitle>New task</DialogTitle>
            <form onSubmit={onSubmit} className="mt-4 flex gap-2">
              <Input name="title" aria-label="Task" placeholder="What to do?" required />
              <Button type="submit">Add</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
