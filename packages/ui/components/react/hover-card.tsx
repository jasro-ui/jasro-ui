"use client";

import { PreviewCard as Base } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// It opens under a mouse and on keyboard focus. On a phone a tap just follows the link.
export const HoverCard = Base.Root;

const popup = `max-h-(--available-height) w-72 max-w-(--available-width) overflow-y-auto
  rounded-(--jasro-radius-lg) border border-line bg-bg p-4 text-sm text-fg shadow-lg
  shadow-black/8`;

const popupMotion = `origin-(--transform-origin) transition duration-(--jasro-speed-fast) ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

type Props<T> = Omit<T, "className"> & { className?: string };

/** An ordinary link: pass href, or render={<Link to="..." />} for your router. */
export function HoverCardTrigger({
  className,
  ...props
}: Props<ComponentProps<typeof Base.Trigger>>) {
  return (
    <Base.Trigger
      className={twMerge(
        `rounded-(--jasro-radius-sm) font-medium text-fg underline decoration-field
        underline-offset-4 transition-colors duration-(--jasro-speed-fast) hover:decoration-fg
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`,
        className,
      )}
      {...props}
    />
  );
}

export interface HoverCardContentProps
  extends
    Props<ComponentProps<typeof Base.Popup>>,
    Pick<ComponentProps<typeof Base.Positioner>, "side" | "align" | "sideOffset"> {
  /** The card opens softly. */
  animated?: boolean;
}

export function HoverCardContent({
  side,
  align = "center",
  sideOffset = 6,
  animated = true,
  className,
  ...props
}: HoverCardContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="z-50"
      >
        <Base.Popup className={twMerge(popup, animated && popupMotion, className)} {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}
