"use client";

import { NumberField } from "@base-ui/react/number-field";
import { type ComponentProps, useState, useSyncExternalStore } from "react";
import { twMerge } from "tailwind-merge";
import { Odometer } from "./odometer";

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
  /** The digits roll when the number is changed with the buttons or the arrow keys. */
  animated?: boolean;
  className?: string;
}

/** A field for a number with a minus and a plus. The arrow keys work too, holding a button repeats. */
export function NumberInput({
  placeholder,
  labels,
  animated = true,
  onValueChange,
  className,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: NumberInputProps) {
  // What is typed shows at once: digits that roll under the cursor would be in the way.
  const [isTyping, setIsTyping] = useState(false);
  // The server may write numbers in another language, so the digits come after the page is ready.
  const isReady = useSyncExternalStore(subscribe, () => true, () => false);
  const isRolling = animated && isReady && !isTyping;

  return (
    <NumberField.Root
      className={twMerge("w-full", className)}
      onValueChange={(value, details) => {
        setIsTyping(details.reason.startsWith("input"));
        onValueChange?.(value, details);
      }}
      {...props}
    >
      <NumberField.Group className={frame}>
        {/* The field is first in the page, so a Label around it belongs to it, not to a button. */}
        <NumberField.Input
          placeholder={placeholder}
          aria-label={label}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          onInput={() => setIsTyping(true)}
          className={twMerge(
            "w-full bg-transparent text-center tabular-nums outline-hidden placeholder:text-muted disabled:cursor-not-allowed",
            isRolling && "text-transparent caret-fg forced-colors:text-[CanvasText]",
          )}
          render={(input, { inputValue }) => (
            <span className="relative flex w-0 flex-1">
              <input {...input} />
              {animated && isReady && (
                // The same number over the field. The field itself keeps the cursor and the selection.
                <span
                  aria-hidden="true"
                  className={twMerge(
                    "pointer-events-none absolute inset-0 grid place-items-center overflow-hidden forced-colors:hidden",
                    isTyping && "invisible",
                  )}
                >
                  <Odometer value={inputValue} />
                </span>
              )}
            </span>
          )}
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

const subscribe = () => () => {};

function Sign({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
