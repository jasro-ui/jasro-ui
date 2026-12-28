import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const lines = `before:h-(--jasro-line-width,1px) before:flex-1 before:bg-line
  after:h-(--jasro-line-width,1px) after:flex-1 after:bg-line`;

export interface SeparatorProps extends ComponentProps<"div"> {
  /** A vertical line takes its height from the row it stands in. */
  orientation?: "horizontal" | "vertical";
}

/** A line between two parts. Text inside stands in the middle of the line. */
export function Separator({
  orientation = "horizontal",
  className,
  children,
  ...props
}: SeparatorProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={twMerge(
        "shrink-0",
        orientation === "vertical" && "w-(--jasro-line-width,1px) self-stretch bg-line",
        orientation === "horizontal" &&
          (children
            ? `flex w-full items-center gap-3 text-xs text-muted ${lines}`
            : "h-(--jasro-line-width,1px) w-full bg-line"),
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
