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

const USAGE = `import { Textarea } from "@/components/ui/textarea";

<Textarea placeholder="Tell us more" />`;

const sections: ComponentSection[] = [
  {
    id: "label",
    title: m.textarea_label_title,
    example: "textarea-label",
    text: m.textarea_label_text,
  },
  {
    id: "with-button",
    title: m.textarea_with_button_title,
    example: "textarea-with-button",
    text: m.textarea_with_button_text,
  },
  {
    id: "invalid",
    title: m.textarea_invalid_title,
    example: "textarea-invalid",
    text: m.textarea_invalid_text,
  },
  { id: "disabled", title: m.component_disabled, example: "textarea-disabled" },
];

const props: ComponentProp[] = [
  { name: "placeholder", type: `string`, text: m.prop_placeholder },
  { name: "rows", type: `number`, text: m.prop_rows },
  { name: "aria-invalid", type: `boolean`, value: `false`, text: m.prop_input_invalid },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function TextareaPage() {
  return (
    <ComponentPage
      name="Textarea"
      description={m.textarea_description()}
      element="textarea"
      usage={USAGE}
      example={Example}
      demo="textarea-demo"
      sections={sections}
      props={props}
      prev={{ title: "Tags Input", to: "/docs/components/tags-input" }}
      next={{ title: "Toast", to: "/docs/components/toast" }}
    />
  );
}
