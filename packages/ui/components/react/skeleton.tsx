import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

export interface SkeletonProps extends ComponentProps<"div"> {
  /** The placeholder slowly blinks. */
  animated?: boolean;
}

/** An empty place for content that is still loading. Set its size with classes. */
export function Skeleton({ animated = true, className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={twMerge(
        "h-4 rounded-(--jasro-radius-sm) bg-soft",
        animated && "animate-pulse motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}
