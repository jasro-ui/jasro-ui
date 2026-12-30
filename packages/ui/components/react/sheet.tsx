"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  PageLock,
} from "./dialog";

// It is a Dialog that stands at the edge of the screen.
export const Sheet = Dialog;
export const SheetTrigger = DialogTrigger;
export const SheetClose = DialogClose;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;

const backdrop = "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs";

const backdropMotion = `transition-opacity duration-(--jasro-speed-slow)
  data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none`;

const popup = `fixed flex flex-col overflow-y-auto overscroll-contain border-line bg-bg p-6 text-fg
  shadow-xl shadow-black/10 focus-visible:outline-hidden`;

const popupMotion = `transition-[translate] duration-(--jasro-speed-slow) ease-(--jasro-ease)
  motion-reduce:transition-none`;

const sides = {
  right: "inset-y-0 right-0 w-[calc(100%-3rem)] max-w-sm border-l",
  left: "inset-y-0 left-0 w-[calc(100%-3rem)] max-w-sm border-r",
  top: "inset-x-0 top-0 max-h-[80dvh] border-b",
  bottom: "inset-x-0 bottom-0 max-h-[80dvh] border-t",
};

const sidesMotion = {
  right: "data-ending-style:translate-x-full data-starting-style:translate-x-full",
  left: "data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
  top: "data-ending-style:-translate-y-full data-starting-style:-translate-y-full",
  bottom: "data-ending-style:translate-y-full data-starting-style:translate-y-full",
};

export interface SheetContentProps extends Omit<ComponentProps<typeof Base.Popup>, "className"> {
  /** The edge of the screen. */
  side?: keyof typeof sides;
  /** The panel slides in from its edge. */
  animated?: boolean;
  /** The panel stays inside this element, not at the edge of the screen. It needs contain-layout. */
  container?: ComponentProps<typeof Base.Portal>["container"];
  className?: string;
}

export function SheetContent({
  side = "right",
  animated = true,
  container,
  className,
  children,
  ...props
}: SheetContentProps) {
  return (
    <Base.Portal container={container}>
      <Base.Backdrop className={twMerge(backdrop, animated && backdropMotion)} />
      <Base.Viewport className="fixed inset-0 z-50 overflow-hidden">
        <Base.Popup
          className={twMerge(popup, sides[side], animated && [popupMotion, sidesMotion[side]], className)}
          {...props}
        >
          {children}
          {!container && <PageLock />}
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
}

/** The row of buttons. It stays at the bottom when the panel is taller than its content. */
export function SheetFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={twMerge("mt-auto flex flex-wrap justify-end gap-2 pt-6", className)} {...props} />
  );
}
