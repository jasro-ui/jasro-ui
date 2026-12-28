import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const base = `inline-flex h-5 min-w-5 items-center justify-center rounded-(--jasro-radius-sm) border
  border-line bg-surface px-1.5 font-sans text-xs font-medium whitespace-nowrap text-muted
  select-none`;

export type KbdProps = ComponentProps<"kbd">;

/** A key or a shortcut. */
export function Kbd({ className, ...props }: KbdProps) {
  return <kbd className={twMerge(base, className)} {...props} />;
}
