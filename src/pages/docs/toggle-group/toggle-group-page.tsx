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

const USAGE = `import { Toggle, ToggleGroup } from "@/components/ui/toggle-group";

<ToggleGroup defaultValue={["left"]}>
  <Toggle value="left">Left</Toggle>
  <Toggle value="right">Right</Toggle>
</ToggleGroup>`;

const sections: ComponentSection[] = [
  {
    id: "multiple",
    title: m.toggle_group_multiple_title,
    example: "toggle-group-multiple",
    text: m.toggle_group_multiple_text,
  },
  {
    id: "required",
    title: m.toggle_group_required_title,
    example: "toggle-group-required",
    text: m.toggle_group_required_text,
  },
  {
    id: "single",
    title: m.toggle_group_single_title,
    example: "toggle-group-single",
    text: m.toggle_group_single_text,
  },
];

const parts: ComponentPart[] = [{ name: "Toggle", text: m.part_toggle_group_toggle }];

const props: ComponentProp[] = [
  { name: "value", type: `string[]`, text: m.prop_toggle_group_value },
  { name: "defaultValue", type: `string[]`, text: m.prop_toggle_group_default_value },
  {
    name: "onValueChange",
    type: `(value: string[]) => void`,
    text: m.prop_toggle_group_on_value_change,
  },
  { name: "multiple", type: `boolean`, value: `false`, text: m.prop_toggle_group_multiple },
  { name: "pressed", type: `boolean`, text: m.prop_toggle_group_pressed },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function ToggleGroupPage() {
  return (
    <ComponentPage
      name="Toggle Group"
      description={m.toggle_group_description()}
      baseUi="toggle-group"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="toggle-group-demo"

      sections={sections}
      props={props}
      prev={{ title: "Toast", to: "/docs/components/toast" }}
      next={{ title: "Tooltip", to: "/docs/components/tooltip" }}
    />
  );
}
