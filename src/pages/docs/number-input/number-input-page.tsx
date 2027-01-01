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

const USAGE = `import { NumberInput } from "@/components/ui/number-input";

<NumberInput defaultValue={1} min={1} max={10} />`;

const sections: ComponentSection[] = [
  {
    id: "format",
    title: m.number_input_format_title,
    example: "number-input-format",
    text: m.number_input_format_text,
  },
  {
    id: "disabled",
    title: m.number_input_disabled_title,
    example: "number-input-disabled",
  },
];

const props: ComponentProp[] = [
  { name: "value", type: `number | null`, text: m.prop_number_input_value },
  { name: "defaultValue", type: `number`, text: m.prop_number_input_default_value },
  {
    name: "onValueChange",
    type: `(value: number | null) => void`,
    text: m.prop_number_input_on_value_change,
  },
  { name: "min", type: `number`, text: m.prop_number_input_min },
  { name: "max", type: `number`, text: m.prop_number_input_max },
  { name: "step", type: `number`, value: `1`, text: m.prop_number_input_step },
  { name: "format", type: `Intl.NumberFormatOptions`, text: m.prop_number_input_format },
  { name: "labels", type: `{ less?: string; more?: string }`, text: m.prop_number_input_labels },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_number_input_animated },
];

export function NumberInputPage() {
  return (
    <ComponentPage
      name="Number Input"
      description={m.number_input_description()}
      baseUi="number-field"
      usage={USAGE}
      example={Example}
      demo="number-input-demo"
      demoStill="number-input-still"
      sections={sections}
      props={props}
      prev={{ title: "Menubar", to: "/docs/components/menubar" }}
      next={{ title: "Odometer", to: "/docs/components/odometer" }}
    />
  );
}
