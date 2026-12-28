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

const USAGE = `import { Breadcrumb, BreadcrumbItem } from "@/components/ui/breadcrumb";

<Breadcrumb>
  <BreadcrumbItem><a href="/shop">Shop</a></BreadcrumbItem>
  <BreadcrumbItem current>Shoes</BreadcrumbItem>
</Breadcrumb>`;

const sections: ComponentSection[] = [
  {
    id: "menu",
    title: m.breadcrumb_menu_title,
    example: "breadcrumb-menu",
    text: m.breadcrumb_menu_text,
  },
];

const parts: ComponentPart[] = [{ name: "BreadcrumbItem", text: m.part_breadcrumb_item }];

const props: ComponentProp[] = [
  { name: "current", type: `boolean`, value: `false`, text: m.prop_breadcrumb_current },
];

export function BreadcrumbPage() {
  return (
    <ComponentPage
      name="Breadcrumb"
      description={m.breadcrumb_description()}
      element="nav"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="breadcrumb-demo"

      sections={sections}
      props={props}
      prev={{ title: "Badge", to: "/docs/components/badge" }}
      next={{ title: "Button", to: "/docs/components/button" }}
    />
  );
}
