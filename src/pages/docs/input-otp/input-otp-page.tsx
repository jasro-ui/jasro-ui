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

const USAGE = `import { InputOTP } from "@/components/ui/input-otp";

<InputOTP aria-label="Code" onValueComplete={check} />`;

const sections: ComponentSection[] = [
  {
    id: "complete",
    title: m.input_otp_complete_title,
    example: "input-otp-complete",
    text: m.input_otp_complete_text,
  },
  {
    id: "invalid",
    title: m.input_otp_invalid_title,
    example: "input-otp-invalid",
    text: m.input_otp_invalid_text,
  },
];

const props: ComponentProp[] = [
  { name: "length", type: `number`, value: `6`, text: m.prop_input_otp_length },
  { name: "split", type: `number`, text: m.prop_input_otp_split },
  { name: "value", type: `string`, text: m.prop_input_otp_value },
  { name: "defaultValue", type: `string`, text: m.prop_input_otp_default_value },
  {
    name: "onValueChange",
    type: `(value: string) => void`,
    text: m.prop_input_otp_on_value_change,
  },
  {
    name: "onValueComplete",
    type: `(value: string) => void`,
    text: m.prop_input_otp_on_value_complete,
  },
  { name: "autoSubmit", type: `boolean`, value: `false`, text: m.prop_input_otp_auto_submit },
  {
    name: "validationType",
    type: `"numeric" | "alpha" | "alphanumeric" | "none"`,
    value: `"numeric"`,
    text: m.prop_input_otp_validation_type,
  },
  { name: "mask", type: `boolean`, value: `false`, text: m.prop_input_otp_mask },
  { name: "name", type: `string`, text: m.prop_input_otp_name },
  {
    name: "cellLabel",
    type: `(index: number, length: number) => string`,
    text: m.prop_input_otp_cell_label,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function InputOTPPage() {
  return (
    <ComponentPage
      name="Input OTP"
      description={m.input_otp_description()}
      baseUi="otp-field"

      usage={USAGE}
      example={Example}
      demo="input-otp-demo"

      sections={sections}
      props={props}
      prev={{ title: "Input", to: "/docs/components/input" }}
      next={{ title: "Kbd", to: "/docs/components/kbd" }}
    />
  );
}
