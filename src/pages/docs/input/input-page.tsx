import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import {
  ComponentPage,
  type ComponentProp,
  type ComponentSection,
} from "@/pages/docs/components/component-page.tsx";
import { inputSamples } from "@/pages/docs/platform/samples.ts";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
  { "input-label": inputSamples },
);

const USAGE = `import { Input } from "@/components/ui/input";

<Input type="email" placeholder="you@example.com" />`;

const sections: ComponentSection[] = [
  {
    id: "password",
    title: m.input_password_title,
    example: "input-password",
    text: m.input_password_text,
  },
  { id: "label", title: m.input_label_title, example: "input-label", text: m.input_label_text },
  { id: "type", title: () => "Type", example: "input-type", text: m.input_type_text },
  {
    id: "with-button",
    title: m.input_button_title,
    example: "input-with-button",
    text: m.input_button_text,
  },
  {
    id: "invalid",
    title: m.input_invalid_title,
    example: "input-invalid",
    text: m.input_invalid_text,
  },
  { id: "disabled", title: m.component_disabled, example: "input-disabled" },
];

const props: ComponentProp[] = [
  {
    name: "type",
    type: `"text" | "email" | "password" | "search" | …`,
    value: `"text"`,
    text: m.prop_input_type,
  },
  { name: "aria-invalid", type: `boolean`, value: `false`, text: m.prop_input_invalid },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function InputPage() {
  return (
    <ComponentPage
      name="Input"
      description={m.input_description()}
      element="input"
      usage={USAGE}
      example={Example}
      demo="input-demo"
      sections={sections}
      props={props}
      prev={{ title: "Hover Card", to: "/docs/components/hover-card" }}
      next={{ title: "Input OTP", to: "/docs/components/input-otp" }}
    />
  );
}
