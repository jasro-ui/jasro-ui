import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import {
  ComponentPage,
  type ComponentProp,
  type ComponentSection,
} from "@/pages/docs/components/component-page.tsx";
import { badgeSamples } from "@/pages/docs/platform/samples.ts";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
  { "badge-demo": badgeSamples },
);

const USAGE = `import { Badge } from "@/components/ui/badge";

<Badge variant="soft">Beta</Badge>`;

const sections: ComponentSection[] = [
  { id: "primary", title: () => "Primary", example: "badge-primary", text: m.badge_primary_text },
  { id: "soft", title: () => "Soft", example: "badge-soft", text: m.badge_soft_text },
  { id: "outline", title: () => "Outline", example: "badge-outline", text: m.badge_outline_text },
  { id: "danger", title: () => "Danger", example: "badge-danger", text: m.badge_danger_text },
  {
    id: "with-icon",
    title: m.component_with_icon,
    example: "badge-with-icon",
    text: m.button_with_icon_text,
  },
  {
    id: "heading",
    title: m.badge_heading_title,
    example: "badge-heading",
    text: m.badge_heading_text,
  },
];

const props: ComponentProp[] = [
  {
    name: "variant",
    type: `"primary" | "soft" | "outline" | "danger"`,
    value: `"primary"`,
    text: m.prop_badge_variant,
  },
];

export function BadgePage() {
  return (
    <ComponentPage
      name="Badge"
      description={m.badge_description()}
      element="span"
      usage={USAGE}
      example={Example}
      demo="badge-demo"
      sections={sections}
      props={props}
      prev={{ title: "Avatar", to: "/docs/components/avatar" }}
      next={{ title: "Breadcrumb", to: "/docs/components/breadcrumb" }}
    />
  );
}
