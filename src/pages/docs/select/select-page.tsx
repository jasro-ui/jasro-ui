import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import {
  ComponentPage,
  type ComponentPart,
  type ComponentProp,
  type ComponentSection,
} from "@/pages/docs/components/component-page.tsx";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

const USAGE = `import { Select, SelectItem } from "@/components/ui/select";

<Select defaultValue="uz">
  <SelectItem value="uz">Uzbekistan</SelectItem>
  <SelectItem value="kz">Kazakhstan</SelectItem>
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

const parts: ComponentPart[] = [
  { name: "SelectItem", text: m.part_select_item },
  { name: "SelectGroup", text: m.part_select_group },
];

const props: ComponentProp[] = [
  { name: "placeholder", type: `ReactNode`, text: m.prop_select_placeholder },
  { name: "defaultValue", type: `string`, text: m.prop_select_default },
  { name: "value", type: `string | null`, text: m.prop_select_value },
  {
    name: "onValueChange",
    type: `(value: string | null) => void`,
    text: m.prop_select_change,
  },
  { name: "name", type: `string`, text: m.prop_select_name },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
  { name: "aria-invalid", type: `boolean`, value: `false`, text: m.prop_input_invalid },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function SelectPage() {
  return (
    <ComponentPage
      name="Select"
      description={m.select_description()}
      baseUi="select"
      parts={parts}
      usage={USAGE}
      example={Example}
      demo="select-demo"
      demoStill="select-still"
      sections={sections}
      props={props}
      prev={{ title: "Scroll Area", to: "/docs/components/scroll-area" }}
      next={{ title: "Separator", to: "/docs/components/separator" }}
    />
  );
}
