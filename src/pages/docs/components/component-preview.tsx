import { type ComponentType, useState } from "react";

import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { m } from "@/paraglide/messages.js";

/** Живой пример компонента и переключатель на его исходный код. */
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
    <div className="w-full">
      <div className="mb-3 flex gap-5 border-b text-sm font-medium">
        {views.map((view) => (
          <button
            key={view.title}
            type="button"
            aria-pressed={view.code === showCode}
            onClick={() => setShowCode(view.code)}
            className="-mb-px cursor-pointer border-b-2 border-transparent py-2 text-muted-foreground hover:text-foreground focus-visible:outline-2 aria-pressed:border-primary aria-pressed:text-foreground"
          >
            {view.title}
          </button>
        ))}
      </div>
      {showCode ? (
        <CodeBlock>{code.trim()}</CodeBlock>
      ) : (
        <div className="flex min-h-56 w-full items-center justify-center rounded-2xl border p-10">
          <Component />
        </div>
      )}
    </div>
  );
}
