"use client";

import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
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
import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Odometer } from "../odometer";
import { Progress } from "../progress";
import { Tab, Tabs, TabsList } from "../tabs";
import { Heading } from "../typography";

export interface Board03Item {
  id: number;
  text: string;
  /** The last day, in any words. */
  due?: string;
  isUrgent?: boolean;
  isDone: boolean;
}

const example: Board03Item[] = [
  { id: 1, text: "Buy the domain", isDone: true },
  { id: 2, text: "Take photos of the products", isDone: true },
  { id: 3, text: "Write the page about delivery", due: "Jan 9", isDone: false },
  { id: 4, text: "Check the payment", due: "Today", isUrgent: true, isDone: false },
  { id: 5, text: "Tell the first customers", due: "Jan 12", isDone: false },
];

const filters = ["All", "Left", "Done"];

export interface Board03Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  items?: Board03Item[];
  /** Called after every change with the whole list: save it here. */
  onItemsChange?: (items: Board03Item[]) => void;
}

/** A list of things to do: check them, add new ones, filter, and drag them by the handle to change the order. */
export function Board03({
  heading = "Before the opening",
  items: start = example,
  onItemsChange,
  className,
  ...props
}: Board03Props) {
  const [items, setItems] = useState(start);
  const [filter, setFilter] = useState("All");
  const id = useId();
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const done = items.filter(({ isDone }) => isDone).length;
  const shown = items.filter(({ isDone }) => filter === "All" || isDone === (filter === "Done"));

  function change(next: Board03Item[]) {
    setItems(next);
    onItemsChange?.(next);
  }

  function onDragEnd({ active, over }: DragEndEvent) {
    const from = items.findIndex((item) => item.id === active.id);
    const to = items.findIndex((item) => item.id === over?.id);
    if (to >= 0 && from !== to) change(arrayMove(items, from, to));
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get("text")).trim();
    if (!text) return;
    const next = Math.max(0, ...items.map((item) => item.id)) + 1;
    change([...items, { id: next, text, isDone: false }]);
    event.currentTarget.reset();
    setFilter("All");
  };

  return (
    <div className={twMerge("w-full text-fg", className)} {...props}>
      <Card className="grid gap-5">
        <header className="grid gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <Heading level={3} size={4}>
              {heading}
            </Heading>
            <span className="shrink-0 text-sm text-muted tabular-nums">
              <Odometer value={done} /> of <Odometer value={items.length} />
            </span>
          </div>
          <Progress
            aria-label={heading}
            value={items.length > 0 ? (done / items.length) * 100 : 0}
          />
        </header>
        <div className="flex items-center justify-between gap-3">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList aria-label="What to show">
              {filters.map((name) => (
                <Tab key={name} value={name}>
                  {name}
                </Tab>
              ))}
            </TabsList>
          </Tabs>
          {done > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => change(items.filter(({ isDone }) => !isDone))}
            >
              Clear done
            </Button>
          )}
        </div>
        <DndContext
          id={id}
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext items={shown} strategy={verticalListSortingStrategy}>
            <ul className="-mx-2 grid gap-1">
              {shown.map((item) => (
                <Row
                  key={item.id}
                  item={item}
                  onCheck={(isDone) =>
                    change(items.map((other) => (other === item ? { ...item, isDone } : other)))
                  }
                  onDelete={() => change(items.filter((other) => other !== item))}
                />
              ))}
            </ul>
            {shown.length === 0 && (
              <p className="py-6 text-center text-sm text-muted">Nothing here</p>
            )}
          </SortableContext>
        </DndContext>
        <form onSubmit={onSubmit} className="flex gap-2">
          <Input
            name="text"
            aria-label="New item"
            placeholder="What else?"
            autoComplete="off"
            className="min-w-0 flex-1"
          />
          <Button type="submit" variant="outline">
            Add
          </Button>
        </form>
      </Card>
    </div>
  );
}

function Row({
  item: { id, text, due, isUrgent, isDone },
  onCheck,
  onDelete,
}: {
  item: Board03Item;
  onCheck: (isDone: boolean) => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  });

  return (
    <li
      ref={setNodeRef}
      data-dragging={isDragging || undefined}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={twMerge(
        "flex items-center gap-2 rounded-(--jasro-radius) px-1 text-sm",
        isDragging && "relative z-1 bg-soft",
      )}
    >
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        {...attributes}
        {...listeners}
        aria-label={`Drag: ${text}`}
        className="cursor-grab touch-none text-muted"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <circle cx="6" cy="4" r="1" />
          <circle cx="10" cy="4" r="1" />
          <circle cx="6" cy="8" r="1" />
          <circle cx="10" cy="8" r="1" />
          <circle cx="6" cy="12" r="1" />
          <circle cx="10" cy="12" r="1" />
        </svg>
      </Button>
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 py-1.5">
        <Checkbox checked={isDone} onChange={(event) => onCheck(event.target.checked)} />
        <span className={twMerge("min-w-0 wrap-anywhere", isDone && "text-muted line-through")}>
          {text}
        </span>
      </label>
      {due && !isDone && <Badge variant={isUrgent ? "danger" : "outline"}>{due}</Badge>}
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label={`Delete: ${text}`}
        onClick={onDelete}
        className="text-muted"
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4.5 4.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </Button>
    </li>
  );
}
