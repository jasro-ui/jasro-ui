import { Tooltip as Base } from "@base-ui/react/tooltip";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

// Put it around a group of tooltips: after the first one the others open at once.
export const TooltipProvider = Base.Provider;

const popup = `max-w-64 origin-(--transform-origin) rounded-[calc(var(--jasro-radius)*0.75)] bg-primary
  px-2 py-1 text-xs font-medium text-balance text-primary-fg transition duration-120 ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-instant:transition-none
  data-starting-style:scale-97 data-starting-style:opacity-0 motion-reduce:transition-none`;

export interface TooltipProps extends Pick<ComponentProps<typeof Base.Positioner>, "side" | "align"> {
  /** The text of the hint. */
  content: ReactNode;
  /** One button or link. Screen readers do not read the hint, so an icon needs an aria-label. */
  children: ReactElement;
  /** How long to wait before showing, in milliseconds. */
  delay?: number;
  className?: string;
}

export function Tooltip({
  content,
  children,
  delay = 400,
  side = "top",
  align,
  className,
}: TooltipProps) {
  return (
    <Base.Root>
      <Base.Trigger delay={delay} render={children} />
      <Base.Portal>
        <Base.Positioner side={side} align={align} sideOffset={6} className="z-50">
          <Base.Popup className={twMerge(popup, className)}>{content}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
