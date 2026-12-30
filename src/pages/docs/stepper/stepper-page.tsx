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

const USAGE = `import { Stepper } from "@/components/ui/stepper";

<Stepper steps={[{ title: "Cart" }, { title: "Payment" }]} value={0} />`;

const sections: ComponentSection[] = [
  {
    id: "icons",
    title: m.stepper_icons_title,
    example: "stepper-icons",
    text: m.stepper_icons_text,
  },
  {
    id: "back",
    title: m.stepper_back_title,
    example: "stepper-back",
    text: m.stepper_back_text,
  },
  {
    id: "vertical",
    title: m.stepper_vertical_title,
    example: "stepper-vertical",
    text: m.stepper_vertical_text,
  },
];

const props: ComponentProp[] = [
  {
    name: "steps",
    type: `{ title: ReactNode; text?: ReactNode; icon?: ReactNode }[]`,
    text: m.prop_stepper_steps,
  },
  { name: "value", type: `number`, text: m.prop_stepper_value },
  { name: "onValueChange", type: `(value: number) => void`, text: m.prop_stepper_on_value_change },
  { name: "vertical", type: `boolean`, value: `false`, text: m.prop_stepper_vertical },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function StepperPage() {
  return (
    <ComponentPage
      name="Stepper"
      description={m.stepper_description()}
      hasHtml={false}
      element="ol"
      usage={USAGE}
      example={Example}
      demo="stepper-demo"
      demoStill="stepper-still"
      sections={sections}
      props={props}
      prev={{ title: "Slider", to: "/docs/components/slider" }}
      next={{ title: "Switch", to: "/docs/components/switch" }}
    />
  );
}
