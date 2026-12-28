import { MorphIcon } from "@/components/morph-icon.tsx";
import { useCopy } from "@/hooks/use-copy.ts";
import { m } from "@/paraglide/messages.js";

/** Команда для терминала: нажатие в любом месте копирует её. */
export function Command({ children, className = "" }: { children: string; className?: string }) {
  const { copied, copy } = useCopy();

  return (
    <button
      type="button"
      onClick={() => copy(children)}
      aria-label={`${m.copy_code()}: ${children}`}
      className={`flex h-9 cursor-pointer items-center justify-between gap-3 rounded-lg border border-border px-3 font-mono text-sm outline-current hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <span className="truncate">{children}</span>
      <MorphIcon icon="copy" done={copied} className="size-4 shrink-0" />
    </button>
  );
}
