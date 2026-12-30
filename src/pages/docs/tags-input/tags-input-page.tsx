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

const USAGE = `import { TagsInput } from "@/components/ui/tags-input";

<TagsInput name="skills" defaultValue={["React"]} />`;

const sections: ComponentSection[] = [
  {
    id: "check",
    title: m.tags_input_check_title,
    example: "tags-input-check",
    text: m.tags_input_check_text,
  },
  {
    id: "max",
    title: m.tags_input_max_title,
    example: "tags-input-max",
    text: m.tags_input_max_text,
  },
  {
    id: "disabled",
    title: m.tags_input_disabled_title,
    example: "tags-input-disabled",
  },
];

const props: ComponentProp[] = [
  { name: "value", type: `string[]`, text: m.prop_tags_input_value },
  { name: "defaultValue", type: `string[]`, value: `[]`, text: m.prop_tags_input_default_value },
  {
    name: "onValueChange",
    type: `(tags: string[]) => void`,
    text: m.prop_tags_input_on_value_change,
  },
  { name: "name", type: `string`, text: m.prop_tags_input_name },
  {
    name: "validate",
    type: `(tag: string) => string | undefined`,
    text: m.prop_tags_input_validate,
  },
  { name: "max", type: `number`, text: m.prop_tags_input_max },
  { name: "removeLabel", type: `(tag: string) => string`, text: m.prop_tags_input_remove_label },
];

export function TagsInputPage() {
  return (
    <ComponentPage
      name="Tags Input"
      description={m.tags_input_description()}
      hasHtml={false}
      element="input"
      usage={USAGE}
      example={Example}
      demo="tags-input-demo"
      sections={sections}
      props={props}
      prev={{ title: "Tabs", to: "/docs/components/tabs" }}
      next={{ title: "Textarea", to: "/docs/components/textarea" }}
    />
  );
}
