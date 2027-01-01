"use client";

import { type ReactNode, useId } from "react";

/** A few fields with a common title and a line after it. */
export function Part({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();

  return (
    <div role="group" aria-labelledby={id} className="grid grid-cols-1 gap-4">
      <p
        id={id}
        className="flex items-center gap-3 text-xs text-muted after:h-px after:flex-1 after:bg-line"
      >
        {title}
      </p>
      {children}
    </div>
  );
}
