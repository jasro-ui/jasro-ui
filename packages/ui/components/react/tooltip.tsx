"use client";

import { Tooltip as Base } from "@base-ui/react/tooltip";
import {
  type ComponentProps,
  createContext,
  type ReactElement,
  type ReactNode,
  useContext,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";

const popup = `max-w-64 rounded-(--jasro-radius-sm) bg-primary px-2 py-1 text-xs
  font-medium text-balance text-primary-fg`;

const popupMotion = `origin-(--transform-origin) transition duration-(--jasro-speed-fast) ease-out
  data-ending-style:scale-97 data-ending-style:opacity-0 data-instant:transition-none
  data-starting-style:scale-97 data-starting-style:opacity-0 motion-reduce:transition-none`;

// In a group there is one hint for all buttons: it moves to the next button and changes its size.
const groupPopup = "h-(--popup-height,auto) w-(--popup-width,auto) p-0";

const groupPositionerMotion = `transition-[top,left,right,bottom,transform] duration-(--jasro-speed)
  ease-(--jasro-ease) data-instant:transition-none motion-reduce:transition-none`;

const groupPopupMotion = `transition-[width,height,scale,opacity] duration-(--jasro-speed)
  ease-(--jasro-ease)`;

const groupViewport = `relative size-full overflow-clip px-2 py-1 **:data-previous:absolute
  **:data-previous:top-1 **:data-previous:left-2 **:data-current:w-[calc(var(--popup-width)-1rem)]
  **:data-previous:w-[calc(var(--popup-width)-1rem)]`;

const groupViewportMotion = `**:data-current:transition-opacity **:data-current:duration-(--jasro-speed-fast)
  **:data-previous:transition-opacity **:data-previous:duration-(--jasro-speed-fast)
  motion-reduce:**:data-current:transition-none motion-reduce:**:data-previous:transition-none`;

// Without this pause the hint would close in the gap between two buttons.
const GROUP_CLOSE_DELAY = 120;

type Hint = Pick<TooltipProps, "content" | "side" | "align" | "className">;

const GroupContext = createContext<Base.Handle<Hint> | null>(null);

export interface TooltipProps extends Pick<ComponentProps<typeof Base.Positioner>, "side" | "align"> {
  /** The text of the hint. */
  content: ReactNode;
  /** One button or link. Screen readers do not read the hint, so an icon needs an aria-label. */
  children: ReactElement;
  /** How long to wait before showing, in milliseconds. */
  delay?: number;
  /** The hint does not appear. Not for a group. */
  disabled?: boolean;
  /** The hint appears softly. In a group this is set on TooltipGroup. */
  animated?: boolean;
  className?: string;
}

export function Tooltip({
  content,
  children,
  delay = 0,
  disabled = false,
  animated = true,
  side = "top",
  align,
  className,
}: TooltipProps) {
  const group = useContext(GroupContext);

  if (group) {
    return (
      <Base.Trigger
        handle={group}
        payload={{ content, side, align, className }}
        delay={delay}
        closeDelay={GROUP_CLOSE_DELAY}
        render={children}
      />
    );
  }

  return (
    <Base.Root disabled={disabled}>
      <Base.Trigger delay={delay} render={children} />
      <Base.Portal>
        <Base.Positioner side={side} align={align} sideOffset={6} className="z-50">
          <Base.Popup className={twMerge(popup, animated && popupMotion, className)}>
            {content}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

export interface TooltipGroupProps {
  /** Any elements with Tooltip inside. */
  children: ReactNode;
  /** The hint slides from one button to another. */
  animated?: boolean;
}

/** Neighboring tooltips share one hint. */
export function TooltipGroup({ children, animated = true }: TooltipGroupProps) {
  const [handle] = useState(() => Base.createHandle<Hint>());

  return (
    <GroupContext value={handle}>
      {children}
      <Base.Root handle={handle}>
        {({ payload }) => (
          <Base.Portal>
            <Base.Positioner
              side={payload?.side}
              align={payload?.align}
              sideOffset={6}
              className={twMerge(
                "z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)",
                animated && groupPositionerMotion,
              )}
            >
              <Base.Popup
                className={twMerge(
                  popup,
                  groupPopup,
                  animated && [popupMotion, groupPopupMotion],
                  payload?.className,
                )}
              >
                <Base.Viewport
                  className={twMerge(
                    groupViewport,
                    animated
                      ? groupViewportMotion
                      : "**:data-previous:hidden",
                    "**:data-current:data-starting-style:opacity-0 **:data-previous:data-ending-style:opacity-0",
                  )}
                >
                  {payload?.content}
                </Base.Viewport>
              </Base.Popup>
            </Base.Positioner>
          </Base.Portal>
        )}
      </Base.Root>
    </GroupContext>
  );
}
