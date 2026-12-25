import type { ComponentProps } from "react";

/** Знак Jasro: две детали, соединённые в одну. */
export function Logo(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17 3h9a3 3 0 0 1 3 3v14a9 9 0 0 1-9 9h-3z" />
      <path d="M15 29H6a3 3 0 0 1-3-3v-8h12z" opacity="0.55" />
    </svg>
  );
}
