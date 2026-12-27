import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// A native radio button: arrow keys move between the ones that share a name. The dot is ::before.
const base = `grid size-4.5 shrink-0 cursor-pointer appearance-none place-content-center rounded-full
  border border-field bg-fg/3 transition duration-120 before:size-2 before:scale-50
  before:rounded-full before:bg-primary-fg before:opacity-0 before:transition before:duration-120
  before:content-[''] enabled:hover:border-primary checked:border-primary checked:bg-primary
  checked:before:scale-100 checked:before:opacity-100 focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-danger
  disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:size-5.5
  pointer-coarse:before:size-2.5 forced-colors:appearance-auto forced-colors:before:hidden`;

export type RadioProps = Omit<ComponentProps<"input">, "type">;

export function Radio({ className, ...props }: RadioProps) {
  return <input type="radio" className={twMerge(base, className)} {...props} />;
}
