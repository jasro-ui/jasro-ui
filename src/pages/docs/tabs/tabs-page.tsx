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

const USAGE = `import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";

<Tabs defaultValue="profile">
  <TabsList>
    <Tab value="profile">Profile</Tab>
    <Tab value="password">Password</Tab>
  </TabsList>
  <TabsPanel value="profile">…</TabsPanel>
  <TabsPanel value="password">…</TabsPanel>
</Tabs>`;

const sections: ComponentSection[] = [
  { id: "icons", title: m.tabs_icons_title, example: "tabs-icons", text: m.tabs_icons_text },
  {
    id: "vertical",
    title: m.tabs_vertical_title,
    example: "tabs-vertical",
    text: m.tabs_vertical_text,
  },
  { id: "disabled", title: m.component_disabled, example: "tabs-disabled" },
];

const parts: ComponentPart[] = [
  { name: "Tabs", text: m.part_tabs },
  { name: "TabsList", text: m.part_tabs_list },
  { name: "Tab", text: m.part_tab },
  { name: "TabsPanel", text: m.part_tabs_panel },
];

const props: ComponentProp[] = [
  { name: "defaultValue", type: `string`, text: m.prop_tabs_default_value },
  { name: "value", type: `string`, text: m.prop_tabs_value },
  { name: "onValueChange", type: `(value: string) => void`, text: m.prop_tabs_on_value_change },
  {
    name: "orientation",
    type: `"horizontal" | "vertical"`,
    value: `"horizontal"`,
    text: m.prop_tabs_orientation,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function TabsPage() {
  return (
    <ComponentPage
      name="Tabs"
      description={m.tabs_description()}
      baseUi="tabs"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="tabs-demo"
      demoStill="tabs-still"
      sections={sections}
      props={props}
      prev={{ title: "Table", to: "/docs/components/table" }}
      next={{ title: "Tags Input", to: "/docs/components/tags-input" }}
    />
  );
}
