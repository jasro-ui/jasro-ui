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

const USAGE = `import { Accordion, AccordionItem } from "@/components/ui/accordion";

<Accordion>
  <AccordionItem title="How can I pay?">By card or in cash.</AccordionItem>
</Accordion>`;

const sections: ComponentSection[] = [
  {
    id: "multiple",
    title: m.accordion_multiple_title,
    example: "accordion-multiple",
    text: m.accordion_multiple_text,
  },
];

const parts: ComponentPart[] = [{ name: "AccordionItem", text: m.part_accordion_item }];

const props: ComponentProp[] = [
  { name: "title", type: `ReactNode`, text: m.prop_accordion_title },
  { name: "value", type: `string`, text: m.prop_accordion_value },
  { name: "defaultValue", type: `string[]`, text: m.prop_accordion_default_value },
  { name: "multiple", type: `boolean`, value: `false`, text: m.prop_accordion_multiple },
  {
    name: "onValueChange",
    type: `(value: string[]) => void`,
    text: m.prop_accordion_on_value_change,
  },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function AccordionPage() {
  return (
    <ComponentPage
      name="Accordion"
      description={m.accordion_description()}
      baseUi="accordion"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="accordion-demo"
      demoStill="accordion-still"
      sections={sections}
      props={props}
      prev={{ title: "Typography", to: "/docs/components/typography" }}
      next={{ title: "Alert", to: "/docs/components/alert" }}
    />
  );
}
