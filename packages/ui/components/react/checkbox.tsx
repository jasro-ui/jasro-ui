"use client";

import { type ComponentProps, useEffect, useImperativeHandle, useRef } from "react";
import { twMerge } from "tailwind-merge";

// A native checkbox: keyboard, forms and screen readers work by themselves. The mark is ::before.
const base = `grid size-4.5 shrink-0 cursor-pointer appearance-none place-content-center
  rounded-[min(calc(var(--jasro-radius)*0.5),6px)] border border-field bg-faint transition
  duration-(--jasro-speed-fast) before:size-2.75 before:scale-50 before:bg-primary-fg before:opacity-0
  before:transition before:duration-(--jasro-speed-fast) before:content-['']
  before:[clip-path:polygon(14%_44%,0_58%,38%_96%,100%_20%,86%_6%,38%_68%)]
  enabled:hover:border-primary checked:border-primary checked:bg-primary checked:before:scale-100
  checked:before:opacity-100 indeterminate:border-primary indeterminate:bg-primary
  indeterminate:before:scale-100 indeterminate:before:opacity-100
  indeterminate:before:[clip-path:inset(42%_4%)] focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-danger
  disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:size-5.5
  pointer-coarse:before:size-3.5 forced-colors:appearance-auto forced-colors:before:hidden`;

export interface CheckboxProps extends Omit<ComponentProps<"input">, "type"> {
  /** A dash instead of a check mark: only some items of the group are selected. */
  indeterminate?: boolean;
}

export function Checkbox({ indeterminate = false, className, ref, ...props }: CheckboxProps) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);

  // HTML has no attribute for this state, and every click clears it, so it is set after each render.
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  });

  return <input ref={input} type="checkbox" className={twMerge(base, className)} {...props} />;
}
