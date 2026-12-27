import { Badge } from "@jasro/badge.tsx";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { isReady } from "@/pages/docs/beta/frameworks.ts";
import { FrameworkButton } from "@/pages/docs/beta/platform-picker.tsx";
import type { Samples } from "@/pages/docs/beta/samples.ts";
import { toHtml } from "@/pages/docs/beta/to-html.ts";
import { useFramework } from "@/pages/docs/beta/use-framework.ts";
import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { m } from "@/paraglide/messages.js";

/** Карточка примера: превью и код для выбранного языка или фреймворка. */
export function FrameworkPreview({ samples, children }: { samples: Samples; children: ReactNode }) {
  const [showCode, setShowCode] = useState(false);
  const [framework] = useFramework();
  const [html, setHtml] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const example = previewRef.current?.firstElementChild;
    if (example) setHtml(toHtml(example));
  }, []);

  const views = [
    { title: m.preview_tab(), code: false },
    { title: m.code_tab(), code: true },
  ];
  const code = framework === "HTML" ? html : samples[framework];

  return (
    <div className="w-full overflow-hidden rounded-2xl border">
      <div className="flex h-11 items-center justify-between gap-4 border-b pr-2 pl-4 text-sm font-medium">
        <div className="flex gap-5">
          {views.map((view) => (
            <button
              key={view.title}
              type="button"
              aria-pressed={view.code === showCode}
              onClick={() => setShowCode(view.code)}
              className="cursor-pointer py-2.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 aria-pressed:text-foreground"
            >
              {view.title}
            </button>
          ))}
        </div>
        {showCode && (
          <div className="flex items-center gap-2">
            {!isReady(framework) && <Badge variant="outline">{m.beta_sample()}</Badge>}
            <FrameworkButton className="h-7 bg-accent px-2.5 text-[13px] hover:bg-foreground/15" />
          </div>
        )}
      </div>
      {showCode && (
        <CodeBlock className="min-h-44 rounded-none! border-0! wrap-anywhere whitespace-pre-wrap">
          {code}
        </CodeBlock>
      )}
      {/* Превью остаётся на странице: из него берётся HTML */}
      <div
        ref={previewRef}
        className={showCode ? "hidden" : "flex min-h-44 items-center justify-center p-8"}
      >
        {children}
      </div>
    </div>
  );
}
