"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";

const sizes = { sm: "size-4", md: "size-5", lg: "size-7" };

const motion = `transition duration-(--jasro-speed-fast) not-has-disabled:active:scale-90
  motion-reduce:transition-none`;

// A star jumps out a bit bigger than it is and settles back.
const jump = `transition-[scale] duration-(--jasro-speed-slow)
  ease-[cubic-bezier(0.34,1.8,0.64,1)] motion-reduce:transition-none`;

export interface RatingProps extends Omit<ComponentProps<"div">, "children" | "defaultValue"> {
  /** How many stars are on. For readOnly it can be a part of a star: 4.5. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** How many stars there are. */
  max?: number;
  size?: keyof typeof sizes;
  /** Only shows the stars, without choosing. */
  readOnly?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** The name of the field in a form. */
  name?: string;
  /** What a screen reader says for a number of stars. */
  starLabel?: (value: number, max: number) => string;
  /** The stars jump out one after another. */
  animated?: boolean;
}

/** Stars. Inside there are native radio buttons: the arrow keys and forms work by themselves. */
export function Rating({
  value: outer,
  defaultValue = 0,
  onValueChange,
  max = 5,
  size = "md",
  readOnly = false,
  disabled,
  required,
  name,
  starLabel = (value, all) => `${value} of ${all}`,
  animated = true,
  className,
  ...props
}: RatingProps) {
  const [inner, setInner] = useState(defaultValue);
  // The number of stars before the last press: the new ones light up one after another.
  const [before, setBefore] = useState(outer ?? defaultValue);
  const id = useId();
  const value = outer ?? inner;
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  if (readOnly) {
    return (
      <div
        role="img"
        aria-label={starLabel(value, max)}
        className={twMerge("flex w-fit gap-0.5", className)}
        {...props}
      >
        {stars.map((star) => (
          <Star key={star} size={size} fill={value - star + 1} />
        ))}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      className={twMerge("flex w-fit has-disabled:opacity-50", className)}
      {...props}
    >
      {stars.map((star) => (
        <label
          key={star}
          className={twMerge(
            "relative cursor-pointer rounded-(--jasro-radius-sm) p-0.5 has-focus-visible:outline-2 has-focus-visible:outline-primary has-disabled:cursor-not-allowed pointer-coarse:p-1.5",
            animated && motion,
          )}
        >
          <input
            type="radio"
            name={name ?? id}
            value={star}
            checked={value === star}
            disabled={disabled}
            required={required}
            aria-label={starLabel(star, max)}
            onChange={() => {
              setBefore(value);
              setInner(star);
              onValueChange?.(star);
            }}
            className="sr-only"
          />
          <Star size={size} fill={value - star + 1} animated={animated} delay={Math.max(0, star - before - 1) * 60} />
        </label>
      ))}
    </div>
  );
}

interface StarProps {
  size: keyof typeof sizes;
  /** From 0 to 1: how much of the star is painted. */
  fill: number;
  animated?: boolean;
  /** In milliseconds. */
  delay?: number;
}

function Star({ size, fill, animated = false, delay = 0 }: StarProps) {
  const part = Math.min(1, Math.max(0, fill));

  return (
    <span aria-hidden="true" className={twMerge("relative block", sizes[size])}>
      <Shape className="text-strong" />
      <span
        className={twMerge(
          "absolute inset-0 text-primary",
          part === 0 && "scale-0",
          animated && jump,
        )}
        style={{
          clipPath: part > 0 && part < 1 ? `inset(0 ${(1 - part) * 100}% 0 0)` : undefined,
          transitionDelay: part > 0 && delay > 0 ? `${delay}ms` : undefined,
        }}
      >
        <Shape />
      </span>
    </span>
  );
}

function Shape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={twMerge("size-full", className)}>
      <path
        d="m8 1.75 1.9 4 4.35.55-3.2 3 .82 4.3L8 11.5l-3.87 2.1.82-4.3-3.2-3 4.35-.55z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
