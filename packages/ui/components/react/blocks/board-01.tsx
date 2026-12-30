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
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import { Checkbox } from "../checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../dialog";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../dropdown";
import { Input } from "../input";
import { Progress } from "../progress";
import { Heading } from "../typography";

/** The number says how full the circle of a column is, in percent. */
const columns = { "To do": 0, "In progress": 50, Done: 100 };

type Column = keyof typeof columns;

const names = Object.keys(columns) as Column[];

export interface Board01Task {
  id: number;
  column: Column;
  title: string;
  text?: string;
  label?: string;
  person?: string;
  due?: string;
  isUrgent?: boolean;
  steps?: { text: string; isDone: boolean }[];
}

type Task = Board01Task;

const example: Task[] = [
  { id: 1, column: "To do", title: "Draw the new icons", label: "Design", person: "Aziza Karimova", due: "Jan 12" },
  { id: 2, column: "To do", title: "Write the welcome letter", label: "Text", person: "Olga Petrova", due: "Jan 15" },
  {
    id: 3,
    column: "In progress",
    title: "Pay by card",
    text: "Customers ask for it every day.",
    label: "Code",
    person: "Timur Aliev",
    due: "Tomorrow",
    isUrgent: true,
    steps: [
      { text: "Connect the bank", isDone: true },
      { text: "Show a receipt", isDone: true },
      { text: "Try it with a real card", isDone: false },
    ],
  },
  { id: 4, column: "In progress", title: "Make the search faster", label: "Code", person: "Daniel Kim", due: "Jan 9" },
  { id: 5, column: "Done", title: "Page with prices", label: "Design", person: "Aziza Karimova" },
];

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
              <List key={name} name={name} tasks={tasks.filter(({ column }) => column === name)}>
                {(task) => (
                  <Item
                    key={task.id}
                    task={task}
                    onChange={(next) => change(tasks.map((item) => (item === task ? next : item)))}
                    onMove={(column) =>
                      change([...tasks.filter((item) => item !== task), { ...task, column }])
                    }
                    onDelete={() => change(tasks.filter((item) => item !== task))}
                  />
                )}
              </List>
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

interface ListProps {
  name: Column;
  tasks: Task[];
  children: (task: Task) => ReactNode;
}

function List({ name, tasks, children }: ListProps) {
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
        <span className="text-sm text-muted tabular-nums">{tasks.length}</span>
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

interface ItemProps {
  task: Task;
  onChange: (task: Task) => void;
  onMove: (column: Column) => void;
  onDelete: () => void;
}

function Item({ task, onChange, onMove, onDelete }: ItemProps) {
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

function TaskText({ task }: { task: Task }) {
  return (
    <>
      <p className="min-h-6 pt-0.5 pr-8 text-sm font-medium wrap-anywhere">{task.title}</p>
      <TaskInfo task={task} />
    </>
  );
}

/** The steps, the labels and the person: on the card and in the window. */
function TaskInfo({ task: { steps = [], label, isUrgent, due, person } }: { task: Task }) {
  const done = steps.filter(({ isDone }) => isDone).length;

  return (
    <>
      {steps.length > 0 && (
        <div className="flex items-center gap-3 text-xs text-muted tabular-nums">
          <Progress aria-label="Steps" value={(done / steps.length) * 100} />
          {done}/{steps.length}
        </div>
      )}
      {(label || person) && (
        <div className="flex items-center gap-2">
          {label && <Badge variant="outline">{label}</Badge>}
          {isUrgent && <Badge variant="danger">Urgent</Badge>}
          {due && <span className="text-xs text-muted">{due}</span>}
          {person && <Avatar name={person} size="xs" className="ml-auto" />}
        </div>
      )}
    </>
  );
}

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={d}
        className={className}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A circle that is as full as the column is close to the end. */
function StageIcon({ value }: { value: number }) {
  if (value === 100) {
    return (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
        <circle cx="8" cy="8" r="6.25" fill="currentColor" />
        <path d="m5.5 8.25 1.75 1.75 3.25-3.75" className="stroke-bg" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" className="size-4">
      <circle cx="8" cy="8" r="5.5" strokeWidth="1.5" />
      {/* A thick line around the middle looks like a filled slice. */}
      <circle cx="8" cy="8" r="1.5" pathLength="100" strokeWidth="3" strokeDasharray={`${value} 100`} transform="rotate(-90 8 8)" />
    </svg>
  );
}
