import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const base = "text-sm font-medium text-fg has-disabled:text-muted";

export interface LabelProps extends ComponentProps<"label"> {
  /** Adds a red asterisk. The field itself needs its own required attribute. */
  required?: boolean;
}

export function Label({ required = false, className, children, ...props }: LabelProps) {
  return (
    <label className={twMerge(base, className)} {...props}>
      {children}
      {required && (
        <span aria-hidden="true" className="ml-0.5 text-danger">
          *
        </span>
      )}
    </label>
  );
}
