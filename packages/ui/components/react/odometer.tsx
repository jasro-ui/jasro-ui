"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

const DIGITS = "0\n1\n2\n3\n4\n5\n6\n7\n8\n9";

const motion =
  "duration-[calc(var(--jasro-speed-slow)*2)] ease-(--jasro-ease) motion-reduce:transition-none";

export interface OdometerProps extends Omit<ComponentProps<"span">, "children"> {
  /** A number, or a text that is ready for people: "$3,820". */
  value: number | string;
  /** How to write a number: the currency, the digits after the point. The same as in Intl.NumberFormat. */
  format?: Intl.NumberFormatOptions;
  /** The language that a number is written in. */
  locale?: string;
  /** The digits roll to a new value. */
  animated?: boolean;
}

/** A number whose digits roll when it changes. */
export function Odometer({
  value,
  format,
  locale = "en-US",
  animated = true,
  className,
  ...props
}: OdometerProps) {
  const text = typeof value === "number" ? new Intl.NumberFormat(locale, format).format(value) : value;
  // The first number stands still, only the next ones move.
  const [shown, setShown] = useState(text);
  const [hasChanged, setHasChanged] = useState(false);
  if (shown !== text) {
    setShown(text);
    setHasChanged(true);
  }

  const start = text.search(/\d/);

  if (!animated || start < 0) {
    return (
      <span className={twMerge("tabular-nums", className)} {...props}>
        {text}
      </span>
    );
  }

  return (
    <span className={twMerge("inline-block whitespace-nowrap tabular-nums", className)} {...props}>
      {/* Screen readers and copying get the number itself, not the rolling digits. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="select-none">
        {[...text].map((char, index) => {
          // Places are counted from the end: in 98 and 102 the ones stay the ones.
          const key = index < start ? `start-${index}` : text.length - index;
          return /\d/.test(char) ? (
            <Digit key={key} digit={Number(char)} isNew={hasChanged} />
          ) : (
            <span key={key} className="whitespace-pre">
              {char}
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** A window with one digit. Behind it there is a column from 0 to 9 that moves up and down. */
function Digit({ digit, isNew }: { digit: number; isNew: boolean }) {
  const column = useRef<HTMLSpanElement>(null);
  const shown = useRef(isNew ? undefined : digit);

  // The column is blurred while it moves.
  useEffect(() => {
    if (!column.current || shown.current === digit) return;
    shown.current = digit;
    const { transitionDuration, transitionProperty } = getComputedStyle(column.current);
    if (transitionProperty === "none") return;
    column.current.animate?.(
      { filter: ["blur(0)", "blur(0.1em)", "blur(0)"], offset: [0, 0.15, 1] },
      { duration: Number.parseFloat(transitionDuration) * 1000 },
    );
  }, [digit]);

  return (
    <span
      className={twMerge(
        // The edges are soft. The window is a little bigger than the digit, so they do not touch it.
        `relative -m-[0.1em] inline-block max-w-[1.2em] p-[0.1em] transition-[max-width,opacity]
        [mask-image:linear-gradient(transparent,black_20%,black_80%,transparent)]`,
        motion,
        isNew && "starting:max-w-0 starting:opacity-0",
      )}
    >
      {/* Holds the place and the line of the text. */}
      <span className="invisible">{digit}</span>
      <span
        ref={column}
        style={{ "--digit": `${digit * -10}%` } as ComponentProps<"span">["style"]}
        className={twMerge(
          "absolute top-[0.1em] left-[0.1em] translate-y-(--digit) whitespace-pre transition-[translate]",
          motion,
          isNew && "starting:translate-y-0",
        )}
      >
        {DIGITS}
      </span>
    </span>
  );
}
