import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const base = `flex w-full items-start gap-3 rounded-(--jasro-radius-lg) border p-4 text-sm/5
  [:where(&>svg)]:size-4 [:where(&>svg)]:h-5 [:where(&>svg)]:shrink-0`;

const variants = {
  default: "border-line bg-surface text-fg",
  danger: "border-danger/25 bg-danger/8 text-danger",
};

export interface AlertProps extends Omit<ComponentProps<"div">, "title"> {
  /** danger is for errors. Screen readers read it at once. */
  variant?: keyof typeof variants;
  title?: ReactNode;
  icon?: ReactNode;
  /** The explanation under the title. */
  children?: ReactNode;
}

/** A message that stays on the page. For one that goes away by itself use Toast. */
export function Alert({
  variant = "default",
  title,
  icon,
  className,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role={variant === "danger" ? "alert" : undefined}
      className={twMerge(base, variants[variant], className)}
      {...props}
    >
      {icon}
      <div className="grid min-w-0 flex-1 gap-1">
        {title && <div className="font-medium">{title}</div>}
        {children && <div className={variant === "danger" ? undefined : "text-muted"}>{children}</div>}
      </div>
    </div>
  );
}
