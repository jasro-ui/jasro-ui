import type { ReactNode } from "react";
import { Icon } from "./icon";

/** A field with an icon on the left. */
export function Field({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <Icon className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted">
        {icon}
      </Icon>
    </div>
  );
}
