"use client";

import { OTPField as Base } from "@base-ui/react/otp-field";
import { type ComponentProps, Fragment } from "react";
import { twMerge } from "tailwind-merge";

// One cell looks like Input.
const cell = `h-11 w-10 min-w-0 rounded-(--jasro-radius) border border-strong bg-faint text-center
  text-lg font-medium text-fg tabular-nums caret-primary transition
  duration-(--jasro-speed-fast) enabled:hover:not-focus-visible:not-aria-invalid:border-field
  focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/18
  focus-visible:outline-hidden aria-invalid:border-danger aria-invalid:bg-danger/6
  aria-invalid:focus-visible:ring-danger/18 disabled:cursor-not-allowed disabled:opacity-50`;

export interface InputOTPProps extends Omit<
  ComponentProps<typeof Base.Root>,
  "children" | "className" | "length"
> {
  /** How many characters the code has. */
  length?: number;
  /** Puts a dash after every so many cells: 3 gives 123-456. */
  split?: number;
  /** The name of each cell for screen readers. */
  cellLabel?: (index: number, length: number) => string;
  className?: string;
}

/** A code from a message. Pasting and filling in from an SMS work at once for all cells. */
export function InputOTP({
  length = 6,
  split,
  cellLabel = (index, count) => `Character ${index} of ${count}`,
  className,
  "aria-label": label,
  "aria-invalid": invalid,
  ...props
}: InputOTPProps) {
  return (
    <Base.Root
      length={length}
      aria-label={label}
      className={twMerge("flex max-w-full items-center gap-2", className)}
      {...props}
    >
      {Array.from({ length }, (_, index) => (
        <Fragment key={index}>
          {split && index > 0 && index % split === 0 && (
            <span aria-hidden="true" className="h-0.5 w-2 shrink-0 rounded-full bg-strong" />
          )}
          {/* The first cell is named by the Label of the whole field. */}
          <Base.Input
            aria-label={index === 0 ? label : cellLabel(index + 1, length)}
            aria-invalid={invalid}
            className={cell}
          />
        </Fragment>
      ))}
    </Base.Root>
  );
}
