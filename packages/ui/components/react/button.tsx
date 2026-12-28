import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

const base = `inline-flex cursor-pointer items-center justify-center rounded-(--jasro-radius) border
  border-transparent font-medium whitespace-nowrap transition duration-(--jasro-speed-fast)
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
  not-disabled:active:scale-97 disabled:cursor-not-allowed disabled:opacity-45 [:where(&_svg)]:shrink-0`;

const variants = {
  primary: "bg-primary text-primary-fg not-disabled:hover:bg-primary/85",
  soft: "border-soft bg-soft text-fg not-disabled:hover:bg-strong",
  outline: "border-line text-fg not-disabled:hover:bg-soft",
  ghost: "text-fg not-disabled:hover:bg-soft",
  danger: "border-danger/15 bg-danger/12 text-danger not-disabled:hover:bg-danger/18",
};

// Everything grows together: text, icon, padding and corners. pb-px lifts the text to the optical
// center. Touch screens get taller buttons: they are easier to hit with a finger.
const sizes = {
  xs: `h-6 gap-1 rounded-(--jasro-radius-sm) px-2 pb-px text-xs
    pointer-coarse:h-8 [:where(&_svg)]:size-3.5`,
  sm: `h-7 gap-1.25 rounded-(--jasro-radius) px-2.5 text-[13px]/[18px]
    pointer-coarse:h-9 [:where(&_svg)]:size-3.75`,
  md: "h-8 gap-1.5 px-3 pb-px text-sm pointer-coarse:h-10 [:where(&_svg)]:size-4",
  lg: `h-9 gap-1.5 rounded-(--jasro-radius) px-3.5 pb-px text-sm
    pointer-coarse:h-11 [:where(&_svg)]:size-4.25`,
  xl: `h-11 gap-2 rounded-(--jasro-radius-lg) px-4.5 text-base
    pointer-coarse:h-12 [:where(&_svg)]:size-4.75`,
};

export interface ButtonStyle {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** A square button with just an icon. Give it an aria-label. */
  iconOnly?: boolean;
  className?: string;
}

/** The look of a button for a link: <a className={buttonClass({ size: "lg" })} href="...">. */
export function buttonClass({
  variant = "primary",
  size = "md",
  iconOnly = false,
  className,
}: ButtonStyle = {}) {
  return twMerge(
    base,
    variants[variant],
    sizes[size],
    iconOnly && "aspect-square shrink-0 p-0",
    className,
  );
}

export interface ButtonProps extends Omit<ComponentProps<"button">, "className">, ButtonStyle {
  /** Shows a spinner and blocks clicks. */
  loading?: boolean;
}

export function Button({
  variant,
  size,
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
      className={buttonClass({ variant, size, iconOnly, className })}
      {...props}
    >
      {loading && (
        <span className="size-3.5 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {!(loading && iconOnly) && children}
    </button>
  );
}
