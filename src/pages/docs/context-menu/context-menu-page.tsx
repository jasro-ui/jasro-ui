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
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

<ContextMenu>
  <ContextMenuTrigger>Right click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Rename</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`;

const sections: ComponentSection[] = [
  {
    id: "submenu",
    title: m.context_menu_submenu_title,
    example: "context-menu-submenu",
    text: m.context_menu_submenu_text,
  },
];

const parts: ComponentPart[] = [
  { name: "ContextMenuTrigger", text: m.part_context_menu_trigger },
  { name: "ContextMenuContent", text: m.part_context_menu_content },
  { name: "ContextMenuItem", text: m.part_context_menu_item },
  { name: "ContextMenuLink", text: m.part_context_menu_link },
  { name: "ContextMenuCheckboxItem", text: m.part_context_menu_checkbox_item },
  { name: "ContextMenuRadioItem", text: m.part_context_menu_radio_item },
  { name: "ContextMenuSubmenu", text: m.part_context_menu_submenu },
  { name: "ContextMenuLabel", text: m.part_context_menu_label },
  { name: "ContextMenuSeparator", text: m.part_context_menu_separator },
];

const props: ComponentProp[] = [
  {
    name: "variant",
    type: `"default" | "danger"`,
    value: `"default"`,
    text: m.prop_context_menu_variant,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "ContextMenuContent" }),
  },
];

export function ContextMenuPage() {
  return (
    <ComponentPage
      name="Context Menu"
      description={m.context_menu_description()}
      baseUi="context-menu"
      parts={parts}
      note={m.context_menu_note()}
      usage={USAGE}
      example={Example}
      demo="context-menu-demo"
      demoStill="context-menu-still"
      sections={sections}
      props={props}
      prev={{ title: "Command", to: "/docs/components/command" }}
      next={{ title: "Date Picker", to: "/docs/components/date-picker" }}
    />
  );
}
