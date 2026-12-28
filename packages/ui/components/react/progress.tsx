"use client";

import { Progress as Base } from "@base-ui/react/progress";
import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const indicatorMotion =
  "transition-[width] duration-(--jasro-speed-slow) ease-(--jasro-ease) motion-reduce:transition-none";

// The end is not known: the whole bar slowly blinks.
const waiting = "data-indeterminate:w-full data-indeterminate:opacity-50";

const waitingMotion = "data-indeterminate:animate-pulse motion-reduce:data-indeterminate:animate-none";

export interface ProgressProps
  extends Omit<ComponentProps<typeof Base.Root>, "children" | "className" | "value"> {
  /** From 0 to 100. null means that the end is not known. */
  value: number | null;
  /** The text above the bar. Without it add an aria-label. */
  label?: ReactNode;
  /** Shows the percent on the right. */
  showValue?: boolean;
  /** The bar grows smoothly. */
  animated?: boolean;
  className?: string;
}

export function Progress({
  value,
  label,
  showValue = false,
  animated = true,
  className,
  ...props
}: ProgressProps) {
  return (
    <Base.Root
      value={value}
      className={twMerge("flex w-full flex-wrap justify-between gap-2 text-sm text-fg", className)}
      {...props}
    >
      {label && <Base.Label className="font-medium">{label}</Base.Label>}
      {showValue && <Base.Value className="ml-auto text-muted tabular-nums" />}
      <Base.Track className="h-2 w-full overflow-hidden rounded-full bg-soft">
        <Base.Indicator
          className={twMerge(
            "h-full rounded-full bg-primary",
            waiting,
            animated && [indicatorMotion, waitingMotion],
          )}
        />
      </Base.Track>
    </Base.Root>
  );
}
