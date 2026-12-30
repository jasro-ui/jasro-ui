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

const USAGE = `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Open</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`;

const sections: ComponentSection[] = [
  {
    id: "options",
    title: m.menubar_options_title,
    example: "menubar-options",
    text: m.menubar_options_text,
  },
];

const parts: ComponentPart[] = [
  { name: "MenubarMenu", text: m.part_menubar_menu },
  { name: "MenubarTrigger", text: m.part_menubar_trigger },
  { name: "MenubarContent", text: m.part_menubar_content },
  { name: "MenubarItem", text: m.part_menubar_item },
  { name: "MenubarCheckboxItem", text: m.part_menubar_checkbox_item },
  { name: "MenubarRadioItem", text: m.part_menubar_radio_item },
  { name: "MenubarSubmenu", text: m.part_menubar_submenu },
  { name: "MenubarSeparator", text: m.part_menubar_separator },
];

const props: ComponentProp[] = [
  {
    name: "variant",
    type: `"default" | "danger"`,
    value: `"default"`,
    text: m.prop_menubar_variant,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "MenubarContent" }),
  },
];

export function MenubarPage() {
  return (
    <ComponentPage
      name="Menubar"
      description={m.menubar_description()}
      baseUi="menubar"
      parts={parts}
      note={m.menubar_note()}
      usage={USAGE}
      example={Example}
      demo="menubar-demo"
      demoStill="menubar-still"
      sections={sections}
      props={props}
      prev={{ title: "Label", to: "/docs/components/label" }}
      next={{ title: "Number Input", to: "/docs/components/number-input" }}
    />
  );
}
