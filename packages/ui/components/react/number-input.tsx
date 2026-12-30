"use client";

import { NumberField } from "@base-ui/react/number-field";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const frame = `flex h-8 w-full overflow-hidden rounded-(--jasro-radius) border border-strong bg-faint
  text-sm font-normal text-fg transition-[border-color,box-shadow] duration-(--jasro-speed-fast)
  not-has-focus-visible:not-has-aria-invalid:not-data-disabled:hover:border-field
  has-focus-visible:border-primary has-focus-visible:ring-3 has-focus-visible:ring-primary/18
  has-aria-invalid:border-danger has-aria-invalid:bg-danger/6 data-disabled:opacity-50
  pointer-coarse:h-10 pointer-coarse:text-base`;

const button = `grid w-8 shrink-0 cursor-pointer place-items-center text-muted select-none
  transition-colors duration-(--jasro-speed-fast) not-data-disabled:hover:bg-soft
  not-data-disabled:hover:text-fg data-disabled:cursor-not-allowed data-disabled:opacity-45
  pointer-coarse:w-10`;

type Root = ComponentProps<typeof NumberField.Root>;

export interface NumberInputProps extends Omit<Root, "children" | "className"> {
  placeholder?: string;
  /** The names of the buttons for screen readers. */
  labels?: { less?: string; more?: string };
  className?: string;
}

/** A field for a number with a minus and a plus. The arrow keys work too, holding a button repeats. */
export function NumberInput({
  placeholder,
  labels,
  className,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: NumberInputProps) {
  return (
    <NumberField.Root className={twMerge("w-full", className)} {...props}>
      <NumberField.Group className={frame}>
        {/* The field is first in the page, so a Label around it belongs to it, not to a button. */}
        <NumberField.Input
          placeholder={placeholder}
          aria-label={label}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          className="w-0 flex-1 bg-transparent text-center tabular-nums outline-hidden placeholder:text-muted disabled:cursor-not-allowed"
        />
        <NumberField.Decrement aria-label={labels?.less ?? "Less"} className={`${button} order-first`}>
          <Sign d="M4 8h8" />
        </NumberField.Decrement>
        <NumberField.Increment aria-label={labels?.more ?? "More"} className={button}>
          <Sign d="M8 4v8M4 8h8" />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}

function Sign({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
