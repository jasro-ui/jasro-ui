import { CheckIcon, CopyIcon } from "lucide-react";

import { useCopy } from "@/hooks/use-copy.ts";
import { m } from "@/paraglide/messages.js";

/** Команда для терминала: нажатие в любом месте копирует её. */
export function Command({ children, className = "" }: { children: string; className?: string }) {
  const { copied, copy } = useCopy();
  const Icon = copied ? CheckIcon : CopyIcon;

  return (
    <button
      type="button"
      onClick={() => copy(children)}
      aria-label={`${m.copy_code()}: ${children}`}
      className={`flex h-12 cursor-pointer items-center justify-between gap-4 rounded-lg border border-current/40 px-4 font-mono text-sm outline-current hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <span className="truncate">{children}</span>
      <Icon className="size-4 shrink-0" />
    </button>
  );
}
