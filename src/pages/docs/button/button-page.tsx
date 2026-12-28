import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import {
  ComponentPage,
  type ComponentProp,
  type ComponentSection,
} from "@/pages/docs/components/component-page.tsx";
import { buttonSamples } from "@/pages/docs/platform/samples.ts";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
  { "button-demo": buttonSamples },
);

const USAGE = `import { Button } from "@/components/ui/button";

<Button variant="outline">Save</Button>`;

const sections: ComponentSection[] = [
  { id: "primary", title: () => "Primary", example: "button-default", text: m.button_primary_text },
  { id: "soft", title: () => "Soft", example: "button-soft", text: m.button_soft_text },
  { id: "outline", title: () => "Outline", example: "button-outline", text: m.button_outline_text },
  { id: "ghost", title: () => "Ghost", example: "button-ghost", text: m.button_ghost_text },
  { id: "danger", title: () => "Danger", example: "button-danger", text: m.button_danger_text },
  { id: "size", title: () => "Size", example: "button-size", text: m.button_size_text },
  {
    id: "with-icon",
    title: m.component_with_icon,
    example: "button-with-icon",
    text: m.button_with_icon_text,
  },
  {
    id: "icon-only",
    title: m.button_icon_only_title,
    example: "button-icon-only",
    text: m.button_icon_only_text,
  },
  {
    id: "loading",
    title: m.button_loading_title,
    example: "button-loading",
    text: m.button_loading_text,
  },
  { id: "disabled", title: m.component_disabled, example: "button-disabled" },
  { id: "link", title: m.button_link_title, example: "button-link", text: m.button_link_text },
];

const props: ComponentProp[] = [
  {
    name: "variant",
    type: `"primary" | "soft" | "outline" | "ghost" | "danger"`,
    value: `"primary"`,
    text: m.prop_button_variant,
  },
  {
    name: "size",
    type: `"xs" | "sm" | "md" | "lg" | "xl"`,
    value: `"md"`,
    text: m.prop_button_size,
  },
  { name: "iconOnly", type: `boolean`, value: `false`, text: m.prop_button_icon_only },
  { name: "loading", type: `boolean`, value: `false`, text: m.prop_button_loading },
  {
    name: "type",
    type: `"button" | "submit" | "reset"`,
    value: `"button"`,
    text: m.prop_button_type,
  },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function ButtonPage() {
  return (
    <ComponentPage
      name="Button"
      description={m.button_description()}
      element="button"
      usage={USAGE}
      example={Example}
      demo="button-demo"
      sections={sections}
      props={props}
      prev={{ title: "Breadcrumb", to: "/docs/components/breadcrumb" }}
      next={{ title: "Card", to: "/docs/components/card" }}
    />
  );
}
