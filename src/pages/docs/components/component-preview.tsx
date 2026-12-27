import { type ComponentType, useState } from "react";

import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { m } from "@/paraglide/messages.js";

/** Карточка с живым примером и его кодом: вкладки стоят в её шапке, активная выделена цветом текста. */
export function ComponentPreview({
  component: Component,
  code,
}: {
  component: ComponentType;
  code: string;
}) {
  const [showCode, setShowCode] = useState(false);
  const views = [
    { title: m.preview_tab(), code: false },
    { title: m.code_tab(), code: true },
  ];

  return (
    <div className="w-full overflow-hidden rounded-2xl border">
      <div className="flex gap-5 border-b px-4 text-sm font-medium">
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
      {showCode ? (
        <CodeBlock className="min-h-44 rounded-none! border-0!">{code.trim()}</CodeBlock>
      ) : (
        <div className="flex min-h-44 w-full items-center justify-center p-8">
          <Component />
        </div>
      )}
    </div>
  );
}
