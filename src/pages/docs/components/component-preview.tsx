import { Switch } from "@jasro/switch.tsx";
import {
  type ComponentType,
  type ReactNode,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { FrameworkCode, FrameworkSelect } from "@/pages/docs/platform/framework-code.tsx";
import type { Samples } from "@/pages/docs/platform/samples.ts";
import { toHtml } from "@/pages/docs/platform/to-html.ts";
import { m } from "@/paraglide/messages.js";

interface Example {
  component: ComponentType;
  code: string;
}

/** Карточка с живым примером и его кодом: вкладки стоят в её шапке, активная выделена цветом текста. */
export function ComponentPreview({
  animated,
  onAnimationChange,
  samples,
  hasHtml = true,
  previewClassName = "p-8",
  overlay,
  tools,
  action,
  codeView,
  ...plain
}: Example & {
  /** Тот же пример с анимацией. Если он есть, в шапке появляется переключатель, сразу включённый. */
  animated?: Example;
  onAnimationChange?: (animated: boolean) => void;
  /** Образцы кода для других фреймворков. */
  samples?: Partial<Samples>;
  /** Работает ли пример как обычный HTML, без скриптов. */
  hasHtml?: boolean;
  /** Отступы вокруг примера. */
  previewClassName?: string;
  /**
   * Закрывает собой пример, например показывает его же в окне телефона. Сам пример остаётся на месте,
   * поэтому карточка не меняет размер.
   */
  overlay?: ReactNode;
  /** Кнопки для превью: на вкладке «Код» их нет. */
  tools?: ReactNode;
  /** Кнопка справа в шапке карточки. */
  action?: ReactNode;
  /** Свой вид кода на React, например с несколькими файлами. */
  codeView?: ReactNode;
}) {
  const [animation, setAnimation] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [html, setHtml] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const { component: Component, code } = (animation && animated) || plain;
  const views = [
    { title: m.preview_tab(), code: false },
    { title: m.code_tab(), code: true },
  ];

  useLayoutEffect(() => {
    const example = previewRef.current?.firstElementChild;
    if (showCode && example) setHtml(toHtml(example));
  }, [showCode, animation]);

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
        <div className="ml-auto flex gap-3">
          {animated && (
            <label className="flex cursor-pointer items-center gap-2 text-muted-foreground transition-colors hover:text-foreground has-checked:text-foreground">
              {m.preview_animation()}
              <Switch
                checked={animation}
                onChange={(event) => {
                  setAnimation(event.currentTarget.checked);
                  onAnimationChange?.(event.currentTarget.checked);
                }}
              />
            </label>
          )}
          {showCode ? <FrameworkSelect /> : tools}
          {action}
        </div>
      </div>
      {showCode && (
        <FrameworkCode
          code={{ ...samples, React: code.trim(), HTML: hasHtml ? html : undefined }}
          reactView={codeView}
        />
      )}
      {/* Превью остаётся на странице: из него берётся HTML */}
      <div
        ref={previewRef}
        className={
          showCode
            ? "hidden"
            : `relative flex min-h-44 w-full items-center justify-center ${overlay ? "invisible" : ""} ${previewClassName}`
        }
      >
        {/* Блоки загружаются отдельно от страницы */}
        <Suspense>
          <Component />
        </Suspense>
        {overlay}
      </div>
    </div>
  );
}
