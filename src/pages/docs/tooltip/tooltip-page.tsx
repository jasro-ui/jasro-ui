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

const USAGE = `import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";

<Tooltip content="Add a file">
  <Button iconOnly aria-label="Add a file">+</Button>
</Tooltip>`;

const sections: ComponentSection[] = [
  {
    id: "group",
    title: m.tooltip_group_title,
    example: "tooltip-group-still",
    animated: "tooltip-group",
    text: m.tooltip_group_text,
  },
  { id: "side", title: m.tooltip_side_title, example: "tooltip-side", text: m.tooltip_side_text },
];

const props: ComponentProp[] = [
  { name: "content", type: `ReactNode`, text: m.prop_tooltip_content },
  { name: "children", type: `ReactElement`, text: m.prop_tooltip_children },
  {
    name: "side",
    type: `"top" | "right" | "bottom" | "left"`,
    value: `"top"`,
    text: m.prop_tooltip_side,
  },
  { name: "delay", type: `number`, value: `0`, text: m.prop_tooltip_delay },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_tooltip_disabled },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function TooltipPage() {
  return (
    <ComponentPage
      name="Tooltip"
      description={m.tooltip_description()}
      baseUi="tooltip"

      note={m.tooltip_note()}
      usage={USAGE}
      example={Example}
      demo="tooltip-demo"
      demoStill="tooltip-still"
      sections={sections}
      props={props}
      prev={{ title: "Toggle Group", to: "/docs/components/toggle-group" }}
      next={{ title: m.colors_title(), to: "/docs/colors" }}
    />
  );
}
