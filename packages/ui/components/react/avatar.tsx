"use client";

import { Avatar as Base } from "@base-ui/react/avatar";
import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const base = `relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full
  bg-[color-mix(in_oklab,var(--jasro-fg)_8%,var(--jasro-bg))] font-medium text-fg select-none
  [:where(&_svg)]:size-1/2`;

// The same heights as the sizes of Button.
const sizes = {
  xs: "size-6 text-[10px]",
  sm: "size-7 text-xs",
  md: "size-8 text-xs",
  lg: "size-9 text-sm",
  xl: "size-11 text-base",
};

export interface AvatarProps extends Omit<ComponentProps<"span">, "children"> {
  /** The name of the person. Its first letters are shown until the picture loads. */
  name: string;
  /** The address of the picture. */
  src?: string;
  size?: keyof typeof sizes;
  /** What to show instead of the letters, for example an icon. */
  children?: ReactNode;
}

export function Avatar({ name, src, size = "md", className, children, ...props }: AvatarProps) {
  return (
    <Base.Root
      role="img"
      aria-label={name}
      className={twMerge(base, sizes[size], className)}
      {...props}
    >
      {src && <Base.Image src={src} alt="" className="size-full object-cover" />}
      <Base.Fallback aria-hidden="true" className="contents">
        {children ?? initialsOf(name)}
      </Base.Fallback>
    </Base.Root>
  );
}

/** Avatars that lie one on another. */
export function AvatarGroup({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={twMerge("flex -space-x-1 *:ring-2 *:ring-bg", className)}
      {...props}
    />
  );
}

/** The first letters of the first and the last word: "Aziza Karimova" is AK. */
function initialsOf(name: string) {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0]!, words.at(-1)!] : words;
  return picked.map((word) => [...word][0] ?? "").join("").toUpperCase();
}
