import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// A native checkbox that screen readers announce as a switch. The thumb is ::before.
const base = `inline-flex h-5 w-8.5 shrink-0 cursor-pointer appearance-none items-center rounded-full
  border border-field bg-fg/3 px-0.5 transition duration-150 before:size-3.5 before:rounded-full
  before:bg-field before:transition before:duration-150 before:content-['']
  enabled:hover:border-primary checked:border-primary checked:bg-primary
  checked:before:translate-x-3.5 checked:before:bg-primary-fg
  rtl:checked:before:-translate-x-3.5 focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-primary aria-invalid:border-danger disabled:cursor-not-allowed
  disabled:opacity-50 pointer-coarse:h-6.5 pointer-coarse:w-11.5 pointer-coarse:before:size-5
  pointer-coarse:checked:before:translate-x-5 rtl:pointer-coarse:checked:before:-translate-x-5
  forced-colors:appearance-auto forced-colors:before:hidden`;

export type SwitchProps = Omit<ComponentProps<"input">, "type" | "role">;

export function Switch({ className, ...props }: SwitchProps) {
  return <input type="checkbox" role="switch" className={twMerge(base, className)} {...props} />;
}
