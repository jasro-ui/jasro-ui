import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import {
  ComponentPage,
  type ComponentProp,
  type ComponentSection,
} from "@/pages/docs/components/component-page.tsx";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

const USAGE = `import { Empty } from "@/components/ui/empty";

<Empty title="No projects yet" text="Create the first one." />`;

const sections: ComponentSection[] = [
  {
    id: "border",
    title: m.empty_border_title,
    example: "empty-border",
    text: m.empty_border_text,
  },
  {
    id: "text",
    title: m.empty_text_title,
    example: "empty-text",
  },
];

const props: ComponentProp[] = [
  { name: "icon", type: `ReactNode`, text: m.prop_empty_icon },
  { name: "title", type: `ReactNode`, text: m.prop_empty_title },
  { name: "text", type: `ReactNode`, text: m.prop_empty_text },
  { name: "level", type: `1 | 2 | 3 | 4`, value: `3`, text: m.prop_empty_level },
  { name: "children", type: `ReactNode`, text: m.prop_empty_children },
];

export function EmptyPage() {
  return (
    <ComponentPage
      name="Empty"
      description={m.empty_description()}
      element="div"
      usage={USAGE}
      example={Example}
      demo="empty-demo"
      sections={sections}
      props={props}
      prev={{ title: "Dropdown", to: "/docs/components/dropdown" }}
      next={{ title: "File Upload", to: "/docs/components/file-upload" }}
    />
  );
}
