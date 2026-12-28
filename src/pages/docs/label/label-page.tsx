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

const USAGE = `import { Label } from "@/components/ui/label";

<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />`;

const sections: ComponentSection[] = [
  {
    id: "checkbox",
    title: m.label_checkbox_title,
    example: "label-checkbox",
    text: m.label_checkbox_text,
  },
  {
    id: "required",
    title: m.label_required_title,
    example: "label-required",
    text: m.label_required_text,
  },
  { id: "disabled", title: m.component_disabled, example: "label-disabled" },
];

const props: ComponentProp[] = [
  { name: "htmlFor", type: `string`, text: m.prop_html_for },
  { name: "required", type: `boolean`, value: `false`, text: m.prop_label_required },
];

export function LabelPage() {
  return (
    <ComponentPage
      name="Label"
      description={m.label_description()}
      element="label"
      usage={USAGE}
      example={Example}
      demo="label-demo"
      sections={sections}
      props={props}
      prev={{ title: "Kbd", to: "/docs/components/kbd" }}
      next={{ title: "Menubar", to: "/docs/components/menubar" }}
    />
  );
}
