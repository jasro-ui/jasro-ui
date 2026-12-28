"use client";

import { ScrollArea as Base } from "@base-ui/react/scroll-area";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const bar = `z-1 flex touch-none p-0.5 opacity-0 transition-opacity duration-(--jasro-speed)
  select-none data-hovering:opacity-100 data-scrolling:opacity-100 data-scrolling:duration-0
  data-[orientation=horizontal]:h-2.5 data-[orientation=horizontal]:flex-col
  data-[orientation=vertical]:w-2.5 motion-reduce:transition-none`;

const thumb = `flex-1 rounded-full bg-field/60 transition-colors duration-(--jasro-speed-fast)
  hover:bg-field data-[orientation=horizontal]:w-(--scroll-area-thumb-width)
  data-[orientation=vertical]:h-(--scroll-area-thumb-height)`;

export interface ScrollAreaProps extends Omit<ComponentProps<typeof Base.Root>, "className"> {
  /** Which way the content scrolls. */
  orientation?: "vertical" | "horizontal" | "both";
  /** The bar stays visible. Without it, it appears under the pointer and while scrolling. */
  alwaysVisible?: boolean;
  /** Set the size here: h-60 or max-h-60. */
  className?: string;
}

/** Scrolling is native, only the bar is drawn: it looks the same everywhere and takes no place. */
export function ScrollArea({
  orientation = "vertical",
  alwaysVisible = false,
  className,
  children,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  ...props
}: ScrollAreaProps) {
  const barClass = twMerge(bar, alwaysVisible && "opacity-100");

  return (
    <Base.Root className={twMerge("relative flex flex-col overflow-hidden", className)} {...props}>
      <Base.Viewport
        role={label || labelledBy ? "region" : undefined}
        aria-label={label}
        aria-labelledby={labelledBy}
        className="min-h-0 grow rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      >
        {/* Base UI makes the content as wide as its longest line: right only for scrolling sideways. */}
        <Base.Content style={orientation === "vertical" ? { minWidth: 0 } : undefined}>
          {children}
        </Base.Content>
      </Base.Viewport>
      {orientation !== "horizontal" && (
        <Base.Scrollbar orientation="vertical" className={barClass}>
          <Base.Thumb className={thumb} />
        </Base.Scrollbar>
      )}
      {orientation !== "vertical" && (
        <Base.Scrollbar orientation="horizontal" className={barClass}>
          <Base.Thumb className={thumb} />
        </Base.Scrollbar>
      )}
      {orientation === "both" && <Base.Corner />}
    </Base.Root>
  );
}
