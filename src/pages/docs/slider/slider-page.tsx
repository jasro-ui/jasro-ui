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

const USAGE = `import { Slider } from "@/components/ui/slider";

<Slider label="Volume" defaultValue={40} showValue />`;

const sections: ComponentSection[] = [
  { id: "range", title: m.slider_range_title, example: "slider-range", text: m.slider_range_text },
  {
    id: "disabled",
    title: m.slider_disabled_title,
    example: "slider-disabled",
    text: m.slider_disabled_text,
  },
];

const props: ComponentProp[] = [
  { name: "value", type: `number | number[]`, text: m.prop_slider_value },
  { name: "defaultValue", type: `number | number[]`, text: m.prop_slider_default_value },
  { name: "onValueChange", type: `(value) => void`, text: m.prop_slider_on_value_change },
  { name: "label", type: `ReactNode`, text: m.prop_slider_label },
  { name: "showValue", type: `boolean`, value: `false`, text: m.prop_slider_show_value },
  { name: "min", type: `number`, value: `0`, text: m.prop_slider_min },
  { name: "max", type: `number`, value: `100`, text: m.prop_slider_max },
  { name: "step", type: `number`, value: `1`, text: m.prop_slider_step },
  { name: "format", type: `Intl.NumberFormatOptions`, text: m.prop_slider_format },
  {
    name: "rangeLabels",
    type: `[string, string]`,
    value: `["From", "To"]`,
    text: m.prop_slider_range_labels,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function SliderPage() {
  return (
    <ComponentPage
      name="Slider"
      description={m.slider_description()}
      baseUi="slider"

      usage={USAGE}
      example={Example}
      demo="slider-demo"

      sections={sections}
      props={props}
      prev={{ title: "Skeleton", to: "/docs/components/skeleton" }}
      next={{ title: "Stepper", to: "/docs/components/stepper" }}
    />
  );
}
