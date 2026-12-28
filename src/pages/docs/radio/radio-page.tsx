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

const USAGE = `import { Radio } from "@/components/ui/radio";

<Radio name="plan" value="free" defaultChecked />
<Radio name="plan" value="team" />`;

const sections: ComponentSection[] = [
  {
    id: "cards",
    title: m.radio_cards_title,
    example: "radio-cards",
    animated: "radio-cards-trace",
    text: m.radio_cards_text,
  },
  { id: "disabled", title: m.component_disabled, example: "radio-disabled" },
];

const parts: ComponentPart[] = [
  { name: "Radio", text: m.part_radio },
  { name: "RadioCards", text: m.part_radio_cards },
  { name: "RadioCard", text: m.part_radio_card },
];

const props: ComponentProp[] = [
  { name: "name", type: `string`, text: m.prop_radio_name },
  { name: "value", type: `string`, text: m.prop_value },
  { name: "defaultChecked", type: `boolean`, value: `false`, text: m.prop_default_checked },
  { name: "checked", type: `boolean`, text: m.prop_checked },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
  { name: "animation", type: `"fade" | "trace"`, value: `"fade"`, text: m.prop_radio_animation },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "RadioCards" }),
  },
];

export function RadioPage() {
  return (
    <ComponentPage
      name="Radio"
      description={m.radio_description()}
      element="input"
      parts={parts}
      usage={USAGE}
      example={Example}
      demo="radio-demo"
      sections={sections}
      props={props}
      prev={{ title: "Progress", to: "/docs/components/progress" }}
      next={{ title: "Scroll Area", to: "/docs/components/scroll-area" }}
    />
  );
}
