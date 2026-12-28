import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Grows with the text where the browser supports field-sizing, elsewhere it can be resized by hand.
// On touch screens the text is 16px: phones zoom the page when a focused field has smaller text.
const base = `field-sizing-content min-h-20 w-full resize-y rounded-(--jasro-radius) border
  border-strong bg-faint px-2.5 py-1.5 text-sm font-normal text-fg transition-[border-color,box-shadow]
  duration-(--jasro-speed-fast) placeholder:text-muted
  enabled:hover:not-focus-visible:not-aria-invalid:border-field focus-visible:border-primary
  focus-visible:ring-3 focus-visible:ring-primary/18 focus-visible:outline-hidden
  aria-invalid:border-danger aria-invalid:bg-danger/6 aria-invalid:focus-visible:ring-danger/18
  disabled:cursor-not-allowed disabled:resize-none disabled:opacity-50 pointer-coarse:text-base`;

export type TextareaProps = ComponentProps<"textarea">;

export function Textarea({ className, ...props }: TextareaProps) {
  return <textarea className={twMerge(base, className)} {...props} />;
}
