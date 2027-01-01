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
  const lineCount = children.replace(/\n$/, "").split("\n").length;
  // Одной строке и выводу команды номера не нужны.
  const isNumbered = !isOutput && lineCount > 1;

  return (
    <div className="group/code relative w-full">
      <pre
        className={`flex max-h-112 w-full items-start overflow-auto rounded-lg border bg-surface py-3.5 pr-12 font-mono text-sm leading-6 ${isNumbered ? "" : "pl-4"} ${className ?? ""}`}
      >
        {/* Остаётся на месте при прокрутке вбок и не попадает в выделенный текст. */}
        {isNumbered && (
          <span
            aria-hidden
            className="sticky left-0 shrink-0 bg-surface px-4 text-right text-muted select-none"
          >
            {Array.from({ length: lineCount }, (_, index) => index + 1).join("\n")}
          </span>
        )}
        <code className="shrink-0">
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
