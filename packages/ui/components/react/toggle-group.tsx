"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as Base } from "@base-ui/react/toggle-group";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const group = `flex w-fit max-w-full gap-0.5 rounded-(--jasro-radius) bg-soft p-0.75
  data-[orientation=vertical]:flex-col`;

const toggle = `inline-flex h-7 min-w-8 shrink-0 cursor-pointer items-center justify-center gap-1.5
  rounded-(--jasro-radius-sm) px-2 text-sm font-medium whitespace-nowrap text-muted
  transition-colors duration-(--jasro-speed-fast) hover:text-fg focus-visible:outline-2
  focus-visible:outline-offset-1 focus-visible:outline-primary data-pressed:bg-strong
  data-pressed:text-fg data-disabled:cursor-not-allowed data-disabled:opacity-45
  data-disabled:hover:text-muted pointer-coarse:h-9 pointer-coarse:min-w-10
  [:where(&_svg)]:size-4 [:where(&_svg)]:shrink-0`;

type Props<T> = Omit<T, "className"> & { className?: string };

export type ToggleGroupProps = Props<ComponentProps<typeof Base<string>>>;

/** Buttons that stay pressed: one of them, or several with multiple. */
export function ToggleGroup({ className, ...props }: ToggleGroupProps) {
  return <Base className={twMerge(group, className)} {...props} />;
}

export type ToggleProps = Props<ComponentProps<typeof BaseToggle<string>>>;

/** One button. It works without a group too. */
export function Toggle({ className, ...props }: ToggleProps) {
  return <BaseToggle className={twMerge(toggle, className)} {...props} />;
}
