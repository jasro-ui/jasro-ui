"use client";

import { Popover as Base } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Base UI keeps the panel inside the screen, closes it on Escape and on a click outside.
export const Popover = Base.Root;
export const PopoverTrigger = Base.Trigger;
export const PopoverClose = Base.Close;

const popup = `max-h-(--available-height) w-72 max-w-(--available-width) overflow-y-auto
  rounded-(--jasro-radius-lg) border border-line bg-bg p-4 text-sm text-fg shadow-lg
  shadow-black/8 focus-visible:outline-hidden`;

const popupMotion = `origin-(--transform-origin) transition duration-(--jasro-speed-fast) ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

type Props<T> = Omit<T, "className"> & { className?: string };

export interface PopoverContentProps
  extends
    Props<ComponentProps<typeof Base.Popup>>,
    Pick<ComponentProps<typeof Base.Positioner>, "side" | "align" | "sideOffset"> {
  /** The panel opens softly. */
  animated?: boolean;
}

export function PopoverContent({
  side,
  align = "center",
  sideOffset = 6,
  animated = true,
  className,
  ...props
}: PopoverContentProps) {
  return (
    <Base.Portal>
      <Base.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={8}
        className="z-50 outline-hidden"
      >
        <Base.Popup className={twMerge(popup, animated && popupMotion, className)} {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export function PopoverTitle({ className, ...props }: Props<ComponentProps<typeof Base.Title>>) {
  return <Base.Title className={twMerge("font-semibold", className)} {...props} />;
}

export function PopoverDescription({
  className,
  ...props
}: Props<ComponentProps<typeof Base.Description>>) {
  return <Base.Description className={twMerge("mt-1 text-muted", className)} {...props} />;
}
