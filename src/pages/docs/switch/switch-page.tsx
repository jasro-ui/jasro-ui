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

const USAGE = `import { Switch } from "@/components/ui/switch";

<Switch defaultChecked />`;

const sections: ComponentSection[] = [
  {
    id: "settings",
    title: m.switch_settings_title,
    example: "switch-settings",
    text: m.switch_settings_text,
  },
  { id: "disabled", title: m.component_disabled, example: "switch-disabled" },
];

const props: ComponentProp[] = [
  { name: "checked", type: `boolean`, text: m.prop_checked },
  { name: "defaultChecked", type: `boolean`, value: `false`, text: m.prop_default_checked },
  { name: "aria-invalid", type: `boolean`, value: `false`, text: m.prop_choice_invalid },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function SwitchPage() {
  return (
    <ComponentPage
      name="Switch"
      description={m.switch_description()}
      element="input"
      usage={USAGE}
      example={Example}
      demo="switch-demo"
      sections={sections}
      props={props}
      prev={{ title: "Select", to: "/docs/components/select" }}
      next={{ title: "Tabs", to: "/docs/components/tabs" }}
    />
  );
}
