import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

/** The path to the current page. Give each BreadcrumbItem a link, and current to the last one. */
export function Breadcrumb({ className, children, ...props }: ComponentProps<"nav">) {
  return (
    <nav aria-label="Breadcrumb" className={twMerge("text-sm text-muted", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">{children}</ol>
    </nav>
  );
}

export interface BreadcrumbItemProps extends ComponentProps<"li"> {
  /** The page that is open now. It is text, not a link. */
  current?: boolean;
}

export function BreadcrumbItem({
  current = false,
  className,
  children,
  ...props
}: BreadcrumbItemProps) {
  return (
    <li
      className={twMerge(
        `group flex items-center gap-2 [:where(&_a)]:rounded-(--jasro-radius-sm)
        [:where(&_a)]:transition-colors [:where(&_a)]:duration-(--jasro-speed-fast)
        [:where(&_a)]:hover:text-fg [:where(&_a)]:focus-visible:outline-2
        [:where(&_a)]:focus-visible:outline-primary`,
        current && "font-medium text-fg",
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="size-3.5 shrink-0 text-muted group-first:hidden rtl:rotate-180"
      >
        <path
          d="m6 4 4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {current ? <span aria-current="page">{children}</span> : children}
    </li>
  );
}
