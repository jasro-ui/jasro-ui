"use client";

import { useDroppable } from "@dnd-kit/core";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { Odometer } from "../../odometer";
import { Progress } from "../../progress";
import { Heading } from "../../typography";
import { type Board02Deal, type Board02Stage, money, sumOf } from "./deals";
import { StageIcon } from "./stage-icon";

export function Stage({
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
          <Odometer value={deals.length} className="text-muted" />
          <Odometer value={money.format(sumOf(deals))} className="ml-auto font-medium" />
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
