import type { ComponentType } from "react";

import { ComponentPreview } from "@/pages/docs/components/component-preview.tsx";
import type { Samples } from "@/pages/docs/platform/samples.ts";

/**
 * Связывает примеры страницы с их исходниками. Вызывайте в файле страницы со своими
 * `import.meta.glob("./examples/*.tsx")`: так в сборку страницы попадают только её примеры.
 */
export function createExamples(
  components: Record<string, ComponentType>,
  sources: Record<string, string>,
  /** Код примеров для других фреймворков, если он уже написан. */
  samples: Record<string, Partial<Samples>> = {},
) {
  const find = (name: string) => {
    const path = `./examples/${name}.tsx`;
    const component = components[path];
    const code = sources[path];
    if (!component || code === undefined) throw new Error(`Example "${name}" not found`);
    // На сайте компоненты Jasro лежат в packages/ui, у пользователей в components/ui.
    // Расширение убираем: с ним импорт работает не в каждом проекте
    return { component, code: code.replace(/@jasro\/([\w-]+)\.tsx/g, "@/components/ui/$1") };
  };

  return function ComponentExample({
    name,
    animated,
    onAnimationChange,
    hasHtml,
    previewClassName,
  }: {
    name: string;
    animated?: string;
    onAnimationChange?: (animated: boolean) => void;
    hasHtml?: boolean;
    previewClassName?: string;
  }) {
    return (
      <ComponentPreview
        {...find(name)}
        animated={animated ? find(animated) : undefined}
        onAnimationChange={onAnimationChange}
        samples={samples[name]}
        hasHtml={hasHtml}
        previewClassName={previewClassName}
      />
    );
  };
}
