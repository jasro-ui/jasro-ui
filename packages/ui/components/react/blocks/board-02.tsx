"use client";

import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { type ComponentProps, useId, useState } from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { Odometer } from "../odometer";
import { Heading } from "../typography";
import { DealText } from "./board-02/deal-text";
import { Deal } from "./board-02/deal";
import {
  type Board02Deal,
  type Board02Stage,
  example,
  exampleStages,
  money,
  sumOf,
} from "./board-02/deals";
import { Stage } from "./board-02/stage";

export type { Board02Deal, Board02Stage } from "./board-02/deals";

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
                <dd className="font-semibold">
                  <Odometer value={money.format(sum)} />
                </dd>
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
