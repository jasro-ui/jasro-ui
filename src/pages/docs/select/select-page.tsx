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

const USAGE = `import { Select } from "@/components/ui/select";

<Select defaultValue="uz">
  <option value="uz">Uzbekistan</option>
  <option value="kz">Kazakhstan</option>
</Select>`;

const sections: ComponentSection[] = [
  { id: "label", title: m.select_label_title, example: "select-label", text: m.select_label_text },
  {
    id: "groups",
    title: m.select_groups_title,
    example: "select-groups",
    text: m.select_groups_text,
  },
  {
    id: "invalid",
    title: m.select_invalid_title,
    example: "select-invalid",
    text: m.select_invalid_text,
  },
  { id: "disabled", title: m.component_disabled, example: "select-disabled" },
];

const props: ComponentProp[] = [
  { name: "children", type: `ReactNode`, text: m.prop_select_children },
  { name: "defaultValue", type: `string`, text: m.prop_select_default },
  { name: "aria-invalid", type: `boolean`, value: `false`, text: m.prop_input_invalid },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function SelectPage() {
  return (
    <ComponentPage
      name="Select"
      description={m.select_description()}
      element="select"
      usage={USAGE}
      example={Example}
      demo="select-demo"
      sections={sections}
      props={props}
      prev={{ title: "Radio", to: "/docs/components/radio" }}
      next={{ title: "Switch", to: "/docs/components/switch" }}
    />
  );
}
