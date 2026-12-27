"use client";

import { Toast as Base } from "@base-ui/react/toast";
import { twMerge } from "tailwind-merge";

/** Shows a message from anywhere: toast.add({ title: "Saved" }). Needs one <Toaster /> on the page. */
export const toast = Base.createToastManager();

const viewport = "fixed inset-x-4 bottom-4 z-50 sm:right-6 sm:bottom-6 sm:left-auto sm:w-88";

// Messages lie in a stack and unfold on hover or focus. Base UI counts their places and sizes.
const root = `absolute right-0 bottom-0 z-[calc(100-var(--toast-index))] h-(--stack-height) w-full
  origin-bottom rounded-[calc(var(--jasro-radius)*1.2)] border border-line bg-bg text-fg shadow-lg
  shadow-black/8 select-none
  [--gap:0.625rem] [--stack-height:var(--toast-frontmost-height,var(--toast-height))]
  [--scale:calc(max(0,1-(var(--toast-index)*0.06)))]
  [--place:calc(var(--toast-offset-y)*-1-var(--toast-index)*var(--gap)+var(--toast-swipe-movement-y))]
  transform-[translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-var(--toast-index)*0.625rem-(1-var(--scale))*var(--stack-height)))_scale(var(--scale))]
  transition-[transform,opacity,height] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]
  after:absolute after:top-full after:left-0 after:h-3 after:w-full after:content-['']
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
  data-expanded:h-(--toast-height)
  data-expanded:transform-[translateX(var(--toast-swipe-movement-x))_translateY(var(--place))]
  data-limited:opacity-0 data-starting-style:transform-[translateY(150%)]
  data-ending-style:opacity-0
  [&[data-ending-style]:not([data-limited],[data-swipe-direction])]:transform-[translateY(150%)]
  data-ending-style:data-[swipe-direction=down]:transform-[translateY(calc(var(--toast-swipe-movement-y)+150%))]
  data-ending-style:data-[swipe-direction=right]:transform-[translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--place))]
  motion-reduce:transition-none`;

const content = `flex h-full items-center gap-3 overflow-hidden p-4 text-sm transition-opacity
  duration-200 data-behind:opacity-0 data-expanded:opacity-100`;

const action = `h-7 shrink-0 cursor-pointer rounded-[calc(var(--jasro-radius)*0.8)] border border-fg/6
  bg-fg/8 px-2.5 pb-px text-[13px] font-medium hover:bg-fg/13 focus-visible:outline-2
  focus-visible:outline-primary pointer-coarse:h-9`;

const close = `-my-1 -mr-1.5 grid size-7 shrink-0 cursor-pointer place-items-center
  rounded-[calc(var(--jasro-radius)*0.8)] text-muted hover:bg-fg/8 hover:text-fg
  focus-visible:outline-2 focus-visible:outline-primary pointer-coarse:size-9`;

export interface ToasterProps {
  /** How long a message stays, in milliseconds. 0 keeps it until it is closed. */
  timeout?: number;
  /** How many messages are visible at once. */
  limit?: number;
  /** The name of the close button for screen readers. */
  closeLabel?: string;
  className?: string;
}

/** The place where messages appear. Add it once, next to the root of the app. */
export function Toaster({
  timeout = 5000,
  limit = 3,
  closeLabel = "Close",
  className,
}: ToasterProps) {
  return (
    <Base.Provider toastManager={toast} timeout={timeout} limit={limit}>
      <Base.Portal>
        <Base.Viewport className={twMerge(viewport, className)}>
          <ToastList closeLabel={closeLabel} />
        </Base.Viewport>
      </Base.Portal>
    </Base.Provider>
  );
}

function ToastList({ closeLabel }: { closeLabel: string }) {
  const { toasts } = Base.useToastManager();

  return toasts.map((item) => (
    <Base.Root key={item.id} toast={item} swipeDirection={["down", "right"]} className={root}>
      <Base.Content className={content}>
        <div className="min-w-0 flex-1">
          <Base.Title className={twMerge("font-medium", item.type === "error" && "text-danger")} />
          <Base.Description className="mt-0.5 text-muted" />
        </div>
        <Base.Action className={action} />
        <Base.Close aria-label={closeLabel} className={close}>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
            <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Base.Close>
      </Base.Content>
    </Base.Root>
  ));
}
