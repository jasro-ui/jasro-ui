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

const USAGE = `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

<HoverCard>
  <HoverCardTrigger href="/aziza">Aziza</HoverCardTrigger>
  <HoverCardContent>Designer from Tashkent</HoverCardContent>
</HoverCard>`;

const sections: ComponentSection[] = [
  {
    id: "delay",
    title: m.hover_card_delay_title,
    example: "hover-card-delay",
    text: m.hover_card_delay_text,
  },
];

const parts: ComponentPart[] = [
  { name: "HoverCardTrigger", text: m.part_hover_card_trigger },
  { name: "HoverCardContent", text: m.part_hover_card_content },
];

const props: ComponentProp[] = [
  { name: "delay", type: `number`, value: `600`, text: m.prop_hover_card_delay },
  { name: "closeDelay", type: `number`, value: `300`, text: m.prop_hover_card_close_delay },
  {
    name: "side",
    type: `"top" | "right" | "bottom" | "left"`,
    value: `"bottom"`,
    text: m.prop_hover_card_side,
  },
  {
    name: "align",
    type: `"start" | "center" | "end"`,
    value: `"center"`,
    text: m.prop_hover_card_align,
  },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "HoverCardContent" }),
  },
];

export function HoverCardPage() {
  return (
    <ComponentPage
      name="Hover Card"
      description={m.hover_card_description()}
      baseUi="preview-card"
      parts={parts}
      note={m.hover_card_note()}
      usage={USAGE}
      example={Example}
      demo="hover-card-demo"
      demoStill="hover-card-still"
      sections={sections}
      props={props}
      prev={{ title: "File Upload", to: "/docs/components/file-upload" }}
      next={{ title: "Input", to: "/docs/components/input" }}
    />
  );
}
