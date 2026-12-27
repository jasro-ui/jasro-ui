import { CheckIcon, CopyIcon } from "lucide-react";
import type { ReactNode } from "react";

import { useCopy } from "@/hooks/use-copy.ts";
import { m } from "@/paraglide/messages.js";

/** Раздел статьи: заголовок с якорем для оглавления. */
export function DocsSection({
  id,
  title,
  level = 2,
  children,
}: {
  id: string;
  title: string;
  level?: 2 | 3;
  children: ReactNode;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section className="flex w-full flex-col items-start gap-4">
      <Heading
        id={id}
        className={
          level === 2
            ? "scroll-mt-24 text-xl font-semibold tracking-tight"
            : "scroll-mt-24 text-base font-semibold tracking-tight"
        }
      >
        {title}
      </Heading>
      {children}
    </section>
  );
}

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md bg-surface px-1.5 py-0.5 font-mono text-[0.85em]">{children}</code>
  );
}

export function CodeBlock({ children, className }: { children: string; className?: string }) {
  const { copied, copy } = useCopy();

  return (
    <div className="group/code relative w-full">
      <pre
        className={`max-h-112 w-full overflow-auto rounded-lg border bg-surface py-3.5 pr-12 pl-4 font-mono text-sm leading-6 ${className ?? ""}`}
      >
        <code>{children}</code>
      </pre>
      <button
        type="button"
        className="absolute top-1.5 right-1.5 icon-button"
        aria-label={m.copy_code()}
        onClick={() => copy(children)}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </div>
  );
}
