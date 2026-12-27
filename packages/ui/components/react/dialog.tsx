import { Dialog as Base } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Base UI keeps the focus inside, closes on Escape and returns the focus to the button.
export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;

const backdrop = `fixed inset-0 z-50 bg-black/50 transition-opacity duration-150
  data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none`;

// The viewport scrolls when the window is taller than the screen.
const viewport = "fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4";

const popup = `w-full max-w-md rounded-[calc(var(--jasro-radius)*1.6)] border border-line bg-bg p-6
  text-fg shadow-xl shadow-black/10 transition duration-150 ease-out focus-visible:outline-hidden
  data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97
  data-starting-style:opacity-0 motion-reduce:transition-none`;

type Props<T> = Omit<T, "className"> & { className?: string };

export function DialogContent({ className, ...props }: Props<ComponentProps<typeof Base.Popup>>) {
  return (
    <Base.Portal>
      <Base.Backdrop className={backdrop} />
      <Base.Viewport className={viewport}>
        <Base.Popup className={twMerge(popup, className)} {...props} />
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
