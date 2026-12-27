import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const base = `inline-flex h-5 items-center gap-1 rounded-[calc(var(--jasro-radius)*0.75)]
  border border-transparent px-1.75 pb-px text-xs font-medium whitespace-nowrap`;

const variants = {
  primary: "bg-primary text-primary-fg",
  soft: "border-fg/6 bg-fg/8 text-fg",
  outline: "border-line text-fg",
  danger: "border-danger/15 bg-danger/12 text-danger",
};

export interface BadgeProps extends ComponentProps<"span"> {
  variant?: keyof typeof variants;
}

export function Badge({
  variant = "primary",
  className,
  ...props
}: BadgeProps) {
  return (
    <span className={twMerge(base, variants[variant], className)} {...props} />
  );
}
