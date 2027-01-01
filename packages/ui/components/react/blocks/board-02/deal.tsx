"use client";

import { useDraggable } from "@dnd-kit/core";
import { twMerge } from "tailwind-merge";
import { Button } from "../../button";
import { Card } from "../../card";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "../../dropdown";
import { DealText } from "./deal-text";
import type { Board02Deal, Board02Stage } from "./deals";
import { StageIcon } from "./stage-icon";

export function Deal({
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
