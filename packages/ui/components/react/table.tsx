import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Everything is in :where, so the classes on your own th and td win.
const table = `w-full text-left text-sm [:where(&_th,&_td)]:p-3 [:where(&_th)]:font-semibold
  [:where(&_thead_th)]:whitespace-nowrap [:where(&_tbody_th)]:font-medium
  [:where(&_tbody_tr,&_tfoot_tr)]:border-t [:where(&_tbody_tr,&_tfoot_tr)]:border-line
  [:where(&_tbody:first-child_tr:first-child)]:border-t-0
  [:where(&_tr[aria-selected=true])]:bg-soft [:where(&_tfoot)]:font-medium
  [:where(&_caption)]:caption-bottom [:where(&_caption)]:border-t [:where(&_caption)]:border-line
  [:where(&_caption)]:p-3 [:where(&_caption)]:text-muted`;

export interface TableProps extends ComponentProps<"table"> {
  /** Classes of the frame around the table. */
  className?: string;
}

/** Put ordinary thead, tbody, tr, th and td inside. A wide table scrolls sideways in its frame. */
export function Table({ className, ...props }: TableProps) {
  return (
    <div
      className={twMerge(
        "w-full overflow-x-auto rounded-(--jasro-radius-xl) border border-line text-fg",
        className,
      )}
    >
      <table className={table} {...props} />
    </div>
  );
}
