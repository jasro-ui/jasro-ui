import { Heading } from "@jasro/typography.tsx";
import type { ReactNode } from "react";

import { MorphIcon } from "@/components/morph-icon.tsx";
import { useCopy } from "@/hooks/use-copy.ts";
import { highlight, type TokenKind } from "@/lib/highlight.ts";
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
  return (
    <section className="flex w-full flex-col items-start gap-4">
      <Heading id={id} level={level} className="scroll-mt-32 lg:scroll-mt-24">
        {title}
      </Heading>
      {children}
    </section>
  );
}

const tokenColors: Record<TokenKind, string> = {
  comment: "text-code-comment",
  string: "text-code-string",
  keyword: "text-code-keyword",
  number: "text-code-number",
  function: "text-code-function",
  type: "text-code-type",
  tag: "text-code-tag",
  attribute: "text-code-attribute",
};

export function CodeBlock({
  children,
  className,
  isOutput = false,
}: {
  children: string;
  className?: string;
  /** Вывод команды, а не код: без подсветки. */
  isOutput?: boolean;
}) {
  const { copied, copy } = useCopy();

  return (
    <div className="group/code relative w-full">
      <pre
        className={`max-h-112 w-full overflow-auto rounded-lg border bg-surface py-3.5 pr-12 pl-4 font-mono text-sm leading-6 ${className ?? ""}`}
      >
        <code>
          {(isOutput ? [{ text: children, kind: undefined }] : highlight(children)).map(
            ({ text, kind }, index) =>
              kind ? (
                <span key={index} className={tokenColors[kind]}>
                  {text}
                </span>
              ) : (
                text
              ),
          )}
        </code>
      </pre>
      <button
        type="button"
        className="absolute top-1.5 right-1.5 icon-button"
        aria-label={m.copy_code()}
        onClick={() => copy(children)}
      >
        <MorphIcon icon="copy" done={copied} />
      </button>
    </div>
  );
}
