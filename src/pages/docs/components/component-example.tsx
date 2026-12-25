import type { ComponentType } from "react";

import { ComponentPreview } from "@/pages/docs/components/component-preview.tsx";

/**
 * Связывает примеры страницы с их исходниками. Вызывайте в файле страницы со своими
 * `import.meta.glob("./examples/*.tsx")`: так в сборку страницы попадают только её примеры.
 */
export function createExamples(
  components: Record<string, ComponentType>,
  sources: Record<string, string>,
) {
  return function ComponentExample({ name }: { name: string }) {
    const path = `./examples/${name}.tsx`;
    const component = components[path];
    const code = sources[path];
    if (!component || code === undefined) throw new Error(`Example "${name}" not found`);
    // На сайте компоненты Jasro лежат в packages/ui, у пользователей в components/ui
    const userCode = code.replaceAll("@jasro/", "@/components/ui/");
    return <ComponentPreview component={component} code={userCode} />;
  };
}
