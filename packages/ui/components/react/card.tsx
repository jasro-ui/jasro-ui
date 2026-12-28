import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const base = `rounded-(--jasro-radius-xl) border border-line bg-surface p-5 text-fg`;

export type CardProps = ComponentProps<"div">;

export function Card({ className, ...props }: CardProps) {
  return <div className={twMerge(base, className)} {...props} />;
}
