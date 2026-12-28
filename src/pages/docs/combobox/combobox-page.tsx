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

const USAGE = `import { Combobox, ComboboxItem } from "@/components/ui/combobox";

<Combobox placeholder="Find a city">
  <ComboboxItem value="tas">Tashkent</ComboboxItem>
</Combobox>`;

const sections: ComponentSection[] = [
  {
    id: "label",
    title: m.combobox_label_title,
    example: "combobox-label",
    text: m.combobox_label_text,
  },
  {
    id: "disabled",
    title: m.combobox_disabled_title,
    example: "combobox-disabled",
    text: m.combobox_disabled_text,
  },
];

const parts: ComponentPart[] = [{ name: "ComboboxItem", text: m.part_combobox_item }];

const props: ComponentProp[] = [
  { name: "value", type: `string | null`, text: m.prop_combobox_value },
  { name: "defaultValue", type: `string | null`, text: m.prop_combobox_default_value },
  {
    name: "onValueChange",
    type: `(value: string | null) => void`,
    text: m.prop_combobox_on_value_change,
  },
  { name: "empty", type: `ReactNode`, value: `"Nothing found"`, text: m.prop_combobox_empty },
  { name: "openLabel", type: `string`, value: `"Show the list"`, text: m.prop_combobox_open_label },
  { name: "name", type: `string`, text: m.prop_combobox_name },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function ComboboxPage() {
  return (
    <ComponentPage
      name="Combobox"
      description={m.combobox_description()}
      baseUi="combobox"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="combobox-demo"
      demoStill="combobox-still"
      sections={sections}
      props={props}
      prev={{ title: "Checkbox", to: "/docs/components/checkbox" }}
      next={{ title: "Command", to: "/docs/components/command" }}
    />
  );
}
