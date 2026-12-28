import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// A native checkbox that screen readers announce as a switch. The thumb is ::before: it moves by its
// own size, and while the switch is pressed it stretches to the side where it will go.
const base = `inline-flex h-5 w-8.5 shrink-0 cursor-pointer appearance-none items-center rounded-full
  border border-field bg-faint px-0.5 [--stretch:0px] [--thumb:--spacing(3.5)] before:h-(--thumb)
  before:w-[calc(var(--thumb)+var(--stretch))] before:rounded-full before:bg-field
  before:content-[''] enabled:hover:border-primary checked:border-primary checked:bg-primary
  checked:before:bg-primary-fg checked:before:translate-x-[calc(var(--thumb)-var(--stretch))]
  rtl:checked:before:-translate-x-[calc(var(--thumb)-var(--stretch))] focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-danger
  disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:h-6.5 pointer-coarse:w-11.5
  pointer-coarse:[--thumb:--spacing(5)] forced-colors:appearance-auto forced-colors:before:hidden`;

const motion = `transition-colors duration-(--jasro-speed) enabled:active:[--stretch:--spacing(1)]
  before:transition-[translate,width,background-color] before:duration-(--jasro-speed-slow)
  before:ease-(--jasro-ease) motion-reduce:transition-none
  motion-reduce:before:transition-none`;

export interface SwitchProps extends Omit<ComponentProps<"input">, "type" | "role"> {
  /** The thumb slides from side to side. */
  animated?: boolean;
}

export function Switch({ animated = true, className, ...props }: SwitchProps) {
  return (
    <input
      type="checkbox"
      role="switch"
      className={twMerge(base, animated && motion, className)}
      {...props}
    />
  );
}
