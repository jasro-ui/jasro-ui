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

const USAGE = `import { Odometer } from "@/components/ui/odometer";

<Odometer value={12480} />`;

const sections: ComponentSection[] = [
  {
    id: "format",
    title: m.odometer_format_title,
    example: "odometer-format",
    text: m.odometer_format_text,
  },
];

const props: ComponentProp[] = [
  { name: "value", type: `number | string`, text: m.prop_odometer_value },
  { name: "format", type: `Intl.NumberFormatOptions`, text: m.prop_odometer_format },
  { name: "locale", type: `string`, value: `"en-US"`, text: m.prop_odometer_locale },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function OdometerPage() {
  return (
    <ComponentPage
      name="Odometer"
      description={m.odometer_description()}
      usage={USAGE}
      example={Example}
      demo="odometer-demo"
      demoStill="odometer-still"
      sections={sections}
      props={props}
      prev={{ title: "Number Input", to: "/docs/components/number-input" }}
      next={{ title: "Pagination", to: "/docs/components/pagination" }}
    />
  );
}
