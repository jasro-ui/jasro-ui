"use client";

import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../dropdown";
import { Progress } from "../progress";
import { Heading } from "../typography";

export interface Board02Deal {
  id: number;
  company: string;
  person: string;
  sum: number;
  /** What to do next. */
  next?: string;
  /** The next step is late. */
  isLate?: boolean;
  stage: string;
}

export interface Board02Stage {
  name: string;
  /** How often deals from here end well, in percent. */
  chance: number;
}

const exampleStages: Board02Stage[] = [
  { name: "New", chance: 10 },
  { name: "Talks", chance: 40 },
  { name: "Offer", chance: 70 },
  { name: "Won", chance: 100 },
];

const example: Board02Deal[] = [
  { id: 1, company: "Green Post", person: "Aziza Karimova", sum: 4200, next: "Call today", stage: "New" },
  { id: 2, company: "Clay Works", person: "Timur Aliev", sum: 1800, next: "Write a letter", isLate: true, stage: "New" },
  { id: 3, company: "North Coffee", person: "Olga Petrova", sum: 7600, next: "Meet on Monday", stage: "Talks" },
  { id: 4, company: "Oak & Sons", person: "Daniel Kim", sum: 12400, next: "Send the contract", stage: "Offer" },
  { id: 5, company: "Blue Lake", person: "Aziza Karimova", sum: 3100, next: "Wait for an answer", stage: "Offer" },
  { id: 6, company: "Sun Bakery", person: "Timur Aliev", sum: 5900, stage: "Won" },
];

export interface Board02Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  /** The columns, from left to right. */
  stages?: Board02Stage[];
  deals?: Board02Deal[];
  /** Save the new stage of a deal here. */
  onMove?: (id: number, stage: string) => void;
  onDelete?: (id: number) => void;
}

/** Deals by stages: the money of every stage and how much of it to expect. Drag a deal or move it with its menu. */
export function Board02({
  heading = "Deals",
  stages = exampleStages,
  deals: start = example,
  onMove,
  onDelete,
  className,
  ...props
}: Board02Props) {
  const [deals, setDeals] = useState(start);
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const id = useId();
  const expected = stages.reduce(
    (total, { name, chance }) =>
      total + (sumOf(deals.filter(({ stage }) => stage === name)) * chance) / 100,
    0,
  );
  const dragged = deals.find((deal) => deal.id === draggedId);
  // A short way for the mouse and a short wait for a finger: clicks and scrolling still work.
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
  );

  function move(deal: Board02Deal, stage: string) {
    if (deal.stage === stage) return;
    setDeals((all) => [...all.filter((item) => item.id !== deal.id), { ...deal, stage }]);
    onMove?.(deal.id, stage);
  }

  function remove(dealId: number) {
    setDeals((all) => all.filter((deal) => deal.id !== dealId));
    onDelete?.(dealId);
  }

  function onDragEnd({ over }: DragEndEvent) {
    if (dragged && over) move(dragged, String(over.id));
    setDraggedId(null);
  }

  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-4 p-4 @3xl:p-6">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <Heading size={3}>{heading}</Heading>
          <dl className="flex gap-6 text-sm @lg:gap-8">
            {[
              { name: "In total", sum: sumOf(deals) },
              { name: "To expect", sum: expected },
            ].map(({ name, sum }) => (
              <div key={name}>
                <dt className="text-muted">{name}</dt>
                <dd className="font-semibold tabular-nums">{money.format(sum)}</dd>
              </div>
            ))}
          </dl>
        </header>
        <DndContext
          id={id}
          sensors={sensors}
          collisionDetection={pointerWithin}
          onDragStart={({ active }) => setDraggedId(Number(active.id))}
          onDragEnd={onDragEnd}
          onDragCancel={() => setDraggedId(null)}
        >
          <div className="grid gap-3 @lg:grid-cols-2 @4xl:grid-cols-4">
            {stages.map((stage) => (
              <Stage
                key={stage.name}
                stage={stage}
                deals={deals.filter((deal) => deal.stage === stage.name)}
              >
                {(deal) => (
                  <Deal
                    key={deal.id}
                    deal={deal}
                    stages={stages.filter((item) => item !== stage)}
                    onMove={(next) => move(deal, next)}
                    onDelete={() => remove(deal.id)}
                  />
                )}
              </Stage>
            ))}
          </div>
          {/* The deal in the hand. In body nothing cuts it off. */}
          {dragged &&
            createPortal(
              <DragOverlay dropAnimation={null}>
                <Card className="cursor-grabbing bg-bg p-3 shadow-lg shadow-black/15">
                  <DealText deal={dragged} />
                </Card>
              </DragOverlay>,
              document.body,
            )}
        </DndContext>
      </div>
    </div>
  );
}

function Stage({
  stage: { name, chance },
  deals,
  children,
}: {
  stage: Board02Stage;
  deals: Board02Deal[];
  children: (deal: Board02Deal) => ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: name });

  return (
    <section
      ref={setNodeRef}
      aria-label={name}
      className={twMerge(
        "grid content-start gap-2 rounded-(--jasro-radius-xl) bg-soft p-2 @lg:min-h-64",
        isOver && "outline-2 -outline-offset-2 outline-primary",
      )}
    >
      <div className="grid gap-2 px-2 pt-1 pb-2 text-sm tabular-nums">
        <div className="flex items-center gap-2">
          <StageIcon value={chance} />
          <Heading level={3} size={4} className="text-sm/6">
            {name}
          </Heading>
          <span className="text-muted">{deals.length}</span>
          <span className="ml-auto font-medium">{money.format(sumOf(deals))}</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted">
          <Progress aria-label="Chance" value={chance} className="[&>*]:h-1 [&>*]:bg-line" />
          {chance}%
        </div>
      </div>
      {deals.map(children)}
      {deals.length === 0 && (
        <p className="px-2 py-6 text-center text-sm text-muted">No deals</p>
      )}
    </section>
  );
}

function Deal({
  deal,
  stages,
  onMove,
  onDelete,
}: {
  deal: Board02Deal;
  stages: Board02Stage[];
  onMove: (stage: string) => void;
  onDelete: () => void;
}) {
  const { listeners, setNodeRef, isDragging } = useDraggable({ id: deal.id });

  return (
    <Card
      ref={setNodeRef}
      {...listeners}
      data-dragging={isDragging || undefined}
      className={twMerge(
        "relative cursor-grab touch-manipulation bg-bg p-3 select-none",
        isDragging && "opacity-40",
      )}
    >
      <DealText deal={deal} />
      <Dropdown>
        <DropdownTrigger
          aria-label={`Move: ${deal.company}`}
          render={<Button variant="ghost" size="xs" iconOnly className="absolute top-2.5 right-2" />}
        >
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <circle cx="3.5" cy="8" r="1.25" />
            <circle cx="8" cy="8" r="1.25" />
            <circle cx="12.5" cy="8" r="1.25" />
          </svg>
        </DropdownTrigger>
        <DropdownContent align="end">
          {stages.map((stage) => (
            <DropdownItem key={stage.name} onClick={() => onMove(stage.name)}>
              <StageIcon value={stage.chance} />
              Move to “{stage.name}”
            </DropdownItem>
          ))}
          <DropdownSeparator />
          <DropdownItem variant="danger" onClick={onDelete}><svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
<path d="M2.5 4.5h11M6 4.5v-2h4v2M4 4.5l.5 9h7l.5-9M6.75 7v4M9.25 7v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>Delete</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </Card>
  );
}

function DealText({ deal }: { deal: Board02Deal }) {
  const { company, person, sum, next, isLate } = deal;

  return (
    <div className="grid gap-3 text-sm">
      <div className="pr-8">
        <p className="truncate font-medium">{company}</p>
        <p className="text-muted tabular-nums">{money.format(sum)}</p>
      </div>
      <div className="flex min-h-6 items-center justify-between gap-2">
        {next ? (
          <Badge variant={isLate ? "danger" : "outline"}>{next}</Badge>
        ) : (
          <Badge variant="soft">Done</Badge>
        )}
        <Avatar name={person} size="xs" />
      </div>
    </div>
  );
}

/** A circle that is as full as the stage is close to the end. */
function StageIcon({ value }: { value: number }) {
  if (value >= 100) {
    return (
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
        <circle cx="8" cy="8" r="6.25" fill="currentColor" />
        <path d="m5.5 8.25 1.75 1.75 3.25-3.75" className="stroke-bg" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      {/* A thick line around the middle looks like a filled slice. */}
      <circle cx="8" cy="8" r="1.5" pathLength="100" stroke="currentColor" strokeWidth="3" strokeDasharray={`${value} 100`} transform="rotate(-90 8 8)" />
    </svg>
  );
}

const sumOf = (deals: Board02Deal[]) => deals.reduce((total, { sum }) => total + sum, 0);

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
