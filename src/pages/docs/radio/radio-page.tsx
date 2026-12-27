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

const USAGE = `import { Radio } from "@/components/ui/radio";

<Radio name="plan" value="free" defaultChecked />
<Radio name="plan" value="team" />`;

const sections: ComponentSection[] = [
  { id: "cards", title: m.radio_cards_title, example: "radio-cards", text: m.radio_cards_text },
  { id: "disabled", title: m.component_disabled, example: "radio-disabled" },
];

const props: ComponentProp[] = [
  { name: "name", type: `string`, text: m.prop_radio_name },
  { name: "value", type: `string`, text: m.prop_value },
  { name: "defaultChecked", type: `boolean`, value: `false`, text: m.prop_default_checked },
  { name: "checked", type: `boolean`, text: m.prop_checked },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function RadioPage() {
  return (
    <ComponentPage
      name="Radio"
      description={m.radio_description()}
      element="input"
      usage={USAGE}
      example={Example}
      demo="radio-demo"
      sections={sections}
      props={props}
      prev={{ title: "Label", to: "/docs/components/label" }}
      next={{ title: "Select", to: "/docs/components/select" }}
    />
  );
}
