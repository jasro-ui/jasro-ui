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

const USAGE = `import { ScrollArea } from "@/components/ui/scroll-area";

<ScrollArea className="h-60">A long text</ScrollArea>`;

const sections: ComponentSection[] = [
  {
    id: "horizontal",
    title: m.scroll_area_horizontal_title,
    example: "scroll-area-horizontal",
    text: m.scroll_area_horizontal_text,
  },
];

const props: ComponentProp[] = [
  {
    name: "orientation",
    type: `"vertical" | "horizontal" | "both"`,
    value: `"vertical"`,
    text: m.prop_scroll_area_orientation,
  },
  {
    name: "alwaysVisible",
    type: `boolean`,
    value: `false`,
    text: m.prop_scroll_area_always_visible,
  },
];

export function ScrollAreaPage() {
  return (
    <ComponentPage
      name="Scroll Area"
      description={m.scroll_area_description()}
      baseUi="scroll-area"

      usage={USAGE}
      example={Example}
      demo="scroll-area-demo"

      sections={sections}
      props={props}
      prev={{ title: "Rating", to: "/docs/components/rating" }}
      next={{ title: "Select", to: "/docs/components/select" }}
    />
  );
}
