import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

// Text that must stay on one line keeps it: text-wrap would turn the wrapping back on.
const pretty = "[:where(&:not(.truncate,.whitespace-nowrap))]:text-pretty";
const balance = "[:where(&:not(.truncate,.whitespace-nowrap))]:text-balance";

// No margins here: the space between elements belongs to the page, usually as a gap.
const headings = {
  1: "text-4xl/11 tracking-tight",
  2: "text-2xl/8 tracking-tight",
  3: "text-lg/7",
  4: "text-base/6",
};

export interface HeadingProps extends ComponentProps<"h1"> {
  /** The place in the page outline, from h1 to h4. */
  level?: keyof typeof headings;
  /** The look, when it should differ from the level. */
  size?: keyof typeof headings;
}

export function Heading({ level = 2, size = level, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={twMerge(balance, "font-semibold text-fg", headings[size], className)}
      {...props}
    />
  );
}

const sizes = {
  lg: "text-lg/8",
  md: "text-base/7",
  sm: "text-sm/6",
  xs: "text-xs/5",
};

export interface TextProps extends ComponentProps<"p"> {
  size?: keyof typeof sizes;
  /** Gray text for things of less importance. */
  muted?: boolean;
  /** span goes inside other text, div can hold blocks. */
  as?: "p" | "span" | "div";
}

export function Text({
  size = "md",
  muted = false,
  as: Tag = "p",
  className,
  ...props
}: TextProps) {
  return (
    <Tag
      className={twMerge(pretty, muted ? "text-muted" : "text-fg", sizes[size], className)}
      {...props}
    />
  );
}

const linkBase = `rounded-(--jasro-radius-sm) underline-offset-4 focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-primary`;

const links = {
  underline: "font-medium text-fg underline",
  hover: "hover:underline",
  muted: "text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg",
};

export interface LinkStyle {
  /** underline is for a link inside a text, hover for a name or a title, muted for a menu. */
  variant?: keyof typeof links;
  className?: string;
}

/** The look of a text link for the link of your router: <Link className={linkClass()} to="/">. */
export function linkClass({ variant = "underline", className }: LinkStyle = {}) {
  return twMerge(linkBase, links[variant], className);
}

export interface TextLinkProps extends Omit<ComponentProps<"a">, "className">, LinkStyle {}

/** A link that looks like a text, not like a button. */
export function TextLink({ variant, className, ...props }: TextLinkProps) {
  return <a className={linkClass({ variant, className })} {...props} />;
}

export type CodeProps = ComponentProps<"code">;

/** A short piece of code inside a text. Its size follows the text around it. */
export function Code({ className, ...props }: CodeProps) {
  return (
    <code
      className={twMerge(
        "rounded-(--jasro-radius-sm) bg-soft px-1.5 py-0.5 font-mono text-[0.875em]",
        className,
      )}
      {...props}
    />
  );
}
