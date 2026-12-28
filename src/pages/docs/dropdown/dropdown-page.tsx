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

const USAGE = `import { Button } from "@/components/ui/button";
import {
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@/components/ui/dropdown";

<Dropdown>
  <DropdownTrigger render={<Button />}>Actions</DropdownTrigger>
  <DropdownContent>
    <DropdownItem>Rename</DropdownItem>
  </DropdownContent>
</Dropdown>`;

const sections: ComponentSection[] = [
  {
    id: "checkbox",
    title: m.dropdown_checkbox_title,
    example: "dropdown-checkbox",
    text: m.dropdown_checkbox_text,
  },
  {
    id: "radio",
    title: m.dropdown_radio_title,
    example: "dropdown-radio",
    text: m.dropdown_radio_text,
  },
  {
    id: "submenu",
    title: m.dropdown_submenu_title,
    example: "dropdown-submenu",
    text: m.dropdown_submenu_text,
  },
];

const parts: ComponentPart[] = [
  { name: "DropdownTrigger", text: m.part_dropdown_trigger },
  { name: "DropdownContent", text: m.part_dropdown_content },
  { name: "DropdownItem", text: m.part_dropdown_item },
  { name: "DropdownLink", text: m.part_dropdown_link },
  { name: "DropdownCheckboxItem", text: m.part_dropdown_checkbox_item },
  { name: "DropdownRadioItem", text: m.part_dropdown_radio_item },
  { name: "DropdownSubmenu", text: m.part_dropdown_submenu },
  { name: "DropdownLabel", text: m.part_dropdown_label },
  { name: "DropdownSeparator", text: m.part_dropdown_separator },
];

const props: ComponentProp[] = [
  {
    name: "variant",
    type: `"default" | "danger"`,
    value: `"default"`,
    text: m.prop_dropdown_variant,
  },
  {
    name: "side",
    type: `"top" | "right" | "bottom" | "left"`,
    value: `"bottom"`,
    text: m.prop_dropdown_side,
  },
  {
    name: "align",
    type: `"start" | "center" | "end"`,
    value: `"start"`,
    text: m.prop_dropdown_align,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "DropdownContent" }),
  },
];

export function DropdownPage() {
  return (
    <ComponentPage
      name="Dropdown"
      description={m.dropdown_description()}
      baseUi="menu"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="dropdown-demo"
      demoStill="dropdown-still"
      sections={sections}
      props={props}
      prev={{ title: "Dialog", to: "/docs/components/dialog" }}
      next={{ title: "File Upload", to: "/docs/components/file-upload" }}
    />
  );
}
