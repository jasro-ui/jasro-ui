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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

<Popover>
  <PopoverTrigger render={<Button />}>Share</PopoverTrigger>
  <PopoverContent>Any content</PopoverContent>
</Popover>`;

const sections: ComponentSection[] = [
  { id: "side", title: m.popover_side_title, example: "popover-side", text: m.popover_side_text },
];

const parts: ComponentPart[] = [
  { name: "PopoverTrigger", text: m.part_popover_trigger },
  { name: "PopoverContent", text: m.part_popover_content },
  { name: "PopoverTitle", text: m.part_popover_title },
  { name: "PopoverDescription", text: m.part_popover_description },
  { name: "PopoverClose", text: m.part_popover_close },
];

const props: ComponentProp[] = [
  {
    name: "side",
    type: `"top" | "right" | "bottom" | "left"`,
    value: `"bottom"`,
    text: m.prop_popover_side,
  },
  {
    name: "align",
    type: `"start" | "center" | "end"`,
    value: `"center"`,
    text: m.prop_popover_align,
  },
  { name: "open", type: `boolean`, text: m.prop_popover_open },
  { name: "onOpenChange", type: `(open: boolean) => void`, text: m.prop_popover_on_open_change },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "PopoverContent" }),
  },
];

export function PopoverPage() {
  return (
    <ComponentPage
      name="Popover"
      description={m.popover_description()}
      baseUi="popover"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="popover-demo"
      demoStill="popover-still"
      sections={sections}
      props={props}
      prev={{ title: "Pagination", to: "/docs/components/pagination" }}
      next={{ title: "Progress", to: "/docs/components/progress" }}
    />
  );
}
