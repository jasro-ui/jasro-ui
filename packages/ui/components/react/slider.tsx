"use client";

import { Slider as Base } from "@base-ui/react/slider";
import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const thumb = `size-4.5 rounded-full border border-line bg-white shadow-sm shadow-black/20
  transition-[scale] duration-(--jasro-speed-fast) has-focus-visible:outline-2
  has-focus-visible:outline-offset-2 has-focus-visible:outline-primary data-dragging:scale-110
  motion-reduce:transition-none pointer-coarse:size-6`;

type Value = number | readonly number[];

export interface SliderProps<T extends Value>
  extends Omit<ComponentProps<typeof Base.Root<T>>, "children" | "className" | "orientation"> {
  /** The text above the line. Without it add an aria-label. */
  label?: ReactNode;
  /** Shows the number on the right. */
  showValue?: boolean;
  /** The names of the two handles for screen readers. */
  rangeLabels?: readonly [string, string];
  className?: string;
}

/** One number, or two in an array: then there are two handles and a range between them. */
export function Slider<T extends Value = number>({
  label,
  showValue = false,
  rangeLabels = ["From", "To"],
  className,
  "aria-label": ariaLabel,
  ...props
}: SliderProps<T>) {
  const value = props.value ?? props.defaultValue;
  const isRange = Array.isArray(value);

  return (
    <Base.Root
      thumbAlignment="edge"
      className={twMerge(
        "flex w-full flex-wrap justify-between gap-x-3 gap-y-1 text-sm text-fg data-disabled:opacity-45",
        className,
      )}
      aria-label={ariaLabel}
      {...props}
    >
      {label && <Base.Label className="font-medium">{label}</Base.Label>}
      {showValue && <Base.Value className="ml-auto text-muted tabular-nums" />}
      <Base.Control className="flex w-full cursor-pointer touch-none items-center py-2 select-none data-disabled:cursor-not-allowed">
        <Base.Track className="h-1.5 w-full rounded-full bg-strong">
          <Base.Indicator className="rounded-full bg-primary" />
          {(isRange ? rangeLabels : [undefined]).map((name, index) => (
            <Base.Thumb
              key={index}
              index={index}
              aria-label={name ?? (label ? undefined : ariaLabel)}
              className={thumb}
            />
          ))}
        </Base.Track>
      </Base.Control>
    </Base.Root>
  );
}
