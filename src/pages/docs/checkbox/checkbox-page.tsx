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

const USAGE = `import { Checkbox } from "@/components/ui/checkbox";

<Checkbox name="terms" />`;

const sections: ComponentSection[] = [
  {
    id: "description",
    title: m.checkbox_description_title,
    example: "checkbox-description",
    text: m.checkbox_description_text,
  },
  {
    id: "group",
    title: m.checkbox_group_title,
    example: "checkbox-group",
    text: m.checkbox_group_text,
  },
  {
    id: "invalid",
    title: m.checkbox_invalid_title,
    example: "checkbox-invalid",
    text: m.checkbox_invalid_text,
  },
  { id: "disabled", title: m.component_disabled, example: "checkbox-disabled" },
];

const props: ComponentProp[] = [
  { name: "checked", type: `boolean`, text: m.prop_checked },
  { name: "defaultChecked", type: `boolean`, value: `false`, text: m.prop_default_checked },
  { name: "indeterminate", type: `boolean`, value: `false`, text: m.prop_indeterminate },
  { name: "aria-invalid", type: `boolean`, value: `false`, text: m.prop_choice_invalid },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function CheckboxPage() {
  return (
    <ComponentPage
      name="Checkbox"
      description={m.checkbox_description()}
      element="input"
      usage={USAGE}
      example={Example}
      demo="checkbox-demo"
      sections={sections}
      props={props}
      prev={{ title: "Carousel", to: "/docs/components/carousel" }}
      next={{ title: "Combobox", to: "/docs/components/combobox" }}
    />
  );
}
