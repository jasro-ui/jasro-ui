import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const base = `inline-flex cursor-pointer items-center justify-center rounded-(--jasro-radius) border
  border-transparent font-medium whitespace-nowrap transition duration-120
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
  enabled:active:scale-97 disabled:cursor-not-allowed disabled:opacity-45 [:where(&_svg)]:shrink-0`;

const variants = {
  primary: "bg-primary text-primary-fg enabled:hover:bg-primary/85",
  soft: "border-fg/6 bg-fg/8 text-fg enabled:hover:bg-fg/13",
  outline: "border-line text-fg enabled:hover:bg-fg/6",
  ghost: "text-fg enabled:hover:bg-fg/6",
  danger: "border-danger/15 bg-danger/12 text-danger enabled:hover:bg-danger/18",
};

// Everything grows together: text, icon, padding and corners. pb-px lifts the text to the optical
// center. Touch screens get taller buttons: they are easier to hit with a finger.
const sizes = {
  xs: `h-6 gap-1 rounded-[calc(var(--jasro-radius)*0.7)] px-2 pb-px text-xs
    pointer-coarse:h-8 [:where(&_svg)]:size-3.5`,
  sm: `h-7 gap-1.25 rounded-[calc(var(--jasro-radius)*0.9)] px-2.5 text-[13px]/[18px]
    pointer-coarse:h-9 [:where(&_svg)]:size-3.75`,
  md: "h-8 gap-1.5 px-3 pb-px text-sm pointer-coarse:h-10 [:where(&_svg)]:size-4",
  lg: `h-9 gap-1.5 rounded-[calc(var(--jasro-radius)*1.1)] px-3.5 pb-px text-sm
    pointer-coarse:h-11 [:where(&_svg)]:size-4.25`,
  xl: `h-11 gap-2 rounded-[calc(var(--jasro-radius)*1.3)] px-4.5 text-base
    pointer-coarse:h-12 [:where(&_svg)]:size-4.75`,
};

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** A square button with just an icon. Give it an aria-label. */
  iconOnly?: boolean;
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  iconOnly = false,
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={twMerge(
        base,
        variants[variant],
        sizes[size],
        iconOnly && "aspect-square shrink-0 p-0",
        className,
      )}
      {...props}
    >
      {loading && (
        <span className="size-3.5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {!(loading && iconOnly) && children}
    </button>
  );
}
