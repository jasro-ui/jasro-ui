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

const USAGE = `import { Separator } from "@/components/ui/separator";

<Separator />`;

const sections: ComponentSection[] = [
  {
    id: "vertical",
    title: m.separator_vertical_title,
    example: "separator-vertical",
    text: m.separator_vertical_text,
  },
  {
    id: "text",
    title: m.separator_text_title,
    example: "separator-text",
    text: m.separator_text_text,
  },
];

const props: ComponentProp[] = [
  {
    name: "orientation",
    type: `"horizontal" | "vertical"`,
    value: `"horizontal"`,
    text: m.prop_separator_orientation,
  },
  { name: "children", type: `ReactNode`, text: m.prop_separator_children },
];

export function SeparatorPage() {
  return (
    <ComponentPage
      name="Separator"
      description={m.separator_description()}
      element="div"

      usage={USAGE}
      example={Example}
      demo="separator-demo"

      sections={sections}
      props={props}
      prev={{ title: "Select", to: "/docs/components/select" }}
      next={{ title: "Sheet", to: "/docs/components/sheet" }}
    />
  );
}
