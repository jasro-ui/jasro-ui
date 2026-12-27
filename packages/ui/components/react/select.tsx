import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// A native select: phones open their own list, and typing jumps to an option.
// The arrow is a background image, so the component stays a single element.
const base = `h-8 w-full cursor-pointer appearance-none truncate rounded-(--jasro-radius) border
  border-fg/15 bg-fg/3
  bg-[url(data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22%23858585%22%20stroke-width=%221.5%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22m4%206%204%204%204-4%22/%3E%3C/svg%3E)]
  bg-size-[1rem] bg-position-[right_0.5rem_center] bg-no-repeat pr-8 pb-px pl-2.5 text-sm
  font-normal text-fg transition duration-120 rtl:bg-position-[left_0.5rem_center] rtl:pr-2.5
  rtl:pl-8 enabled:hover:not-focus-visible:not-aria-invalid:border-field
  focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/18
  focus-visible:outline-hidden aria-invalid:border-danger aria-invalid:bg-danger/6
  aria-invalid:focus-visible:ring-danger/18 disabled:cursor-not-allowed disabled:opacity-50
  pointer-coarse:h-10 pointer-coarse:text-base [&_:is(option,optgroup)]:bg-bg
  [&_:is(option,optgroup)]:text-fg`;

export type SelectProps = ComponentProps<"select">;

export function Select({ className, ...props }: SelectProps) {
  return <select className={twMerge(base, className)} {...props} />;
}
