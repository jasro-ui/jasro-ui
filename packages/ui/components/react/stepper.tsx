import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const circle = `grid size-7 shrink-0 place-items-center rounded-full border text-xs font-medium
  tabular-nums *:col-start-1 *:row-start-1 [&_svg]:size-3.5`;

// The line runs to the next step first, and then its circle lights up.
const circleMotion = `transition duration-(--jasro-speed) motion-reduce:transition-none`;

const lineMotion = `transition-[scale] duration-(--jasro-speed-slow) ease-(--jasro-ease)
  motion-reduce:transition-none`;

// The mark is drawn like with a pen.
const markMotion = `transition-[stroke-dashoffset] duration-(--jasro-speed-slow)
  ease-(--jasro-ease) motion-reduce:transition-none`;

export interface StepperStep {
  title: ReactNode;
  /** A small text under the title. */
  text?: ReactNode;
  /** An svg instead of the number. */
  icon?: ReactNode;
}

export interface StepperProps extends Omit<ComponentProps<"ol">, "children"> {
  steps: StepperStep[];
  /** The number of the current step, from 0. If it is equal to the number of steps, all are done. */
  value: number;
  /** With it a press on a step that is done goes back to it. */
  onValueChange?: (value: number) => void;
  /** The steps go down, one under another. */
  vertical?: boolean;
  /** The line runs to the next step and the mark is drawn. */
  animated?: boolean;
}

/** Where a person is on a way of several steps. In a narrow place only the current title is shown. */
export function Stepper({
  steps,
  value,
  onValueChange,
  vertical = false,
  animated = true,
  className,
  ...props
}: StepperProps) {
  return (
    <ol
      className={twMerge(
        "w-full text-sm text-fg",
        vertical ? "grid" : "@container flex items-start gap-3",
        className,
      )}
      {...props}
    >
      {steps.map(({ title, text, icon }, index) => {
        const isDone = index < value;
        const isCurrent = index === value;
        const isLast = index === steps.length - 1;
        const content = (
          <>
            <span
              className={twMerge(
                circle,
                animated && circleMotion,
                animated && isCurrent && "delay-(--jasro-speed)",
                isDone && "border-primary bg-primary text-primary-fg",
                isCurrent && "border-primary ring-4 ring-primary/12",
                index > value && "border-line text-muted",
              )}
            >
              <span
                className={twMerge(animated && circleMotion, isDone && "scale-50 opacity-0")}
              >
                {icon ?? index + 1}
              </span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="m3.5 8.5 3 3 6-7"
                  pathLength="1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1 2"
                  // A bit more than the whole length: the round end is hidden too.
                  strokeDashoffset={isDone ? 0 : 1.2}
                  className={animated ? markMotion : undefined}
                />
              </svg>
            </span>
            <span
              className={twMerge(
                "grid pt-1 text-left",
                index > value && "text-muted",
                !vertical && !isCurrent && "@max-md:sr-only",
              )}
            >
              <span className="font-medium">{title}</span>
              {text && <span className="text-muted">{text}</span>}
            </span>
          </>
        );

        return (
          <li
            key={index}
            aria-current={isCurrent ? "step" : undefined}
            className={twMerge(
              "relative flex gap-3",
              vertical ? "pb-7 last:pb-0" : !isLast && "flex-1",
            )}
          >
            {isDone && onValueChange ? (
              <button
                type="button"
                onClick={() => onValueChange(index)}
                className="flex cursor-pointer gap-2.5 rounded-(--jasro-radius-sm) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {content}
              </button>
            ) : (
              <span className="flex gap-2.5">{content}</span>
            )}
            {!isLast && (
              <span
                aria-hidden="true"
                className={twMerge(
                  "bg-line",
                  vertical ? "absolute top-9 bottom-2 left-3.5 w-px" : "mt-3.5 h-px min-w-4 flex-1",
                )}
              >
                <span
                  className={twMerge(
                    "block size-full bg-primary",
                    vertical ? "origin-top" : "origin-left rtl:origin-right",
                    !isDone && (vertical ? "scale-y-0" : "scale-x-0"),
                    animated && lineMotion,
                  )}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
