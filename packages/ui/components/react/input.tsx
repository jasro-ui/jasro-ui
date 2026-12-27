import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// On touch screens the text is 16px: phones zoom the page when a focused field has smaller text.
const base = `h-8 w-full rounded-(--jasro-radius) border border-fg/15 bg-fg/3 px-2.5 pb-px text-sm
  font-normal text-fg transition duration-120 placeholder:text-muted
  enabled:hover:not-focus-visible:not-aria-invalid:border-field focus-visible:border-primary
  focus-visible:ring-3 focus-visible:ring-primary/18 focus-visible:outline-hidden
  aria-invalid:border-danger aria-invalid:bg-danger/6
  aria-invalid:focus-visible:ring-danger/18 disabled:cursor-not-allowed disabled:opacity-50
  pointer-coarse:h-10 pointer-coarse:text-base`;

export type InputProps = ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input className={twMerge(base, className)} {...props} />;
}
