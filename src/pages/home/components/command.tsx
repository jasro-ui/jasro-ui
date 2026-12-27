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
      className={`flex h-9 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border px-3 font-mono text-[13px] outline-current hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <span className="truncate">{children}</span>
      <Icon className="size-4 shrink-0" />
    </button>
  );
}
