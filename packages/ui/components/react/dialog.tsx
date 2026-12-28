"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { type ComponentProps, useLayoutEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";

// Base UI keeps the focus inside, closes on Escape and returns the focus to the button.
export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;

const backdrop = "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs";

const backdropMotion = `transition-opacity duration-(--jasro-speed)
  data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none`;

// The viewport scrolls when the window is taller than the screen.
const viewport = "fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4";

const popup = `w-full max-w-md rounded-(--jasro-radius-xl) border border-line bg-bg p-6
  text-fg shadow-xl shadow-black/10 focus-visible:outline-hidden`;

// The window grows out of its button and shrinks back into it: Origin below sets --from-*.
// Without a button it just fades in at its place.
const popupMotion = `transition-[translate,scale,opacity] duration-(--jasro-speed-slow)
  ease-(--jasro-ease)
  data-ending-style:[scale:var(--from-scale,0.97)] data-ending-style:opacity-0
  data-ending-style:duration-(--jasro-speed) data-ending-style:ease-in-out
  data-ending-style:[translate:var(--from-x,0px)_var(--from-y,0px)]
  data-starting-style:[scale:var(--from-scale,0.97)] data-starting-style:opacity-0
  data-starting-style:[translate:var(--from-x,0px)_var(--from-y,0px)]
  data-starting-style:transition-none motion-reduce:transition-none`;

type Props<T> = Omit<T, "className"> & { className?: string };

export interface DialogContentProps extends Props<ComponentProps<typeof Base.Popup>> {
  /** The window grows out of its button and shrinks back into it. */
  animated?: boolean;
}

export function DialogContent({
  animated = true,
  className,
  children,
  ...props
}: DialogContentProps) {
  return (
    <Base.Portal>
      <Base.Backdrop className={twMerge(backdrop, animated && backdropMotion)} />
      <Base.Viewport className={viewport}>
        <Base.Popup className={twMerge(popup, animated && popupMotion, className)} {...props}>
          {children}
          <PageLock />
          {animated && <Origin />}
        </Base.Popup>
      </Base.Viewport>
    </Base.Portal>
  );
}

export function DialogTitle({ className, ...props }: Props<ComponentProps<typeof Base.Title>>) {
  return <Base.Title className={twMerge("text-lg/6 font-semibold", className)} {...props} />;
}

export function DialogDescription({
  className,
  ...props
}: Props<ComponentProps<typeof Base.Description>>) {
  return <Base.Description className={twMerge("mt-2 text-sm text-muted", className)} {...props} />;
}

/** The row of buttons at the bottom. */
export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={twMerge("mt-6 flex flex-wrap justify-end gap-2", className)} {...props} />
  );
}

let locks = 0;
let unlock = () => {};

/**
 * Stops the page behind the window from scrolling. Base UI would do it too, but it keeps an empty
 * strip in place of the scrollbar, and the backdrop cannot cover it. Here the scrollbar goes away
 * and the page gets a padding of the same width, so nothing moves. Sheet uses it too.
 */
export function PageLock() {
  useLayoutEffect(() => {
    if (locks++ === 0) unlock = lockPage();
    return () => {
      if (--locks === 0) unlock();
    };
  }, []);

  return null;
}

function lockPage() {
  const { documentElement: html, body } = document;
  const { overflow } = html.style;
  const { paddingRight } = body.style;
  const width = html.clientWidth;
  const padding = parseFloat(getComputedStyle(body).paddingRight);

  html.style.overflow = "hidden";
  const scrollbar = html.clientWidth - width;
  if (scrollbar > 0) body.style.paddingRight = `${padding + scrollbar}px`;

  return () => {
    html.style.overflow = overflow;
    body.style.paddingRight = paddingRight;
  };
}

/** Tells the window where its button is: when it opens, and again when it closes. */
function Origin() {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const popup = ref.current?.parentElement;
    if (popup) return growFromButton(popup);
  }, []);

  return <span ref={ref} hidden />;
}

function growFromButton(popup: HTMLElement) {
  // Base UI links the button to the window only while it is open, so the button is remembered.
  const button = document.querySelector(`[aria-controls="${CSS.escape(popup.id)}"]`);
  const viewport = popup.parentElement;
  if (!button || !viewport) return;

  const measure = () => {
    const from = button.getBoundingClientRect();
    if (from.width === 0) {
      // The button is gone, for example deleted together with its row.
      for (const name of ["--from-x", "--from-y", "--from-scale"]) popup.style.removeProperty(name);
      return;
    }
    // offsetLeft and offsetTop ignore the animation, so they always give the final place.
    const x = popup.offsetLeft - viewport.scrollLeft + popup.offsetWidth / 2;
    const y = popup.offsetTop - viewport.scrollTop + popup.offsetHeight / 2;
    popup.style.setProperty("--from-x", `${from.left + from.width / 2 - x}px`);
    popup.style.setProperty("--from-y", `${from.top + from.height / 2 - y}px`);
    popup.style.setProperty("--from-scale", `${from.width / popup.offsetWidth}`);
  };

  measure();
  const observer = new MutationObserver(measure);
  observer.observe(popup, { attributeFilter: ["data-ending-style"] });
  return () => observer.disconnect();
}
