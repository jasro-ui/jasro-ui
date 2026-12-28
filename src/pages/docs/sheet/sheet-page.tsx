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
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

<Sheet>
  <SheetTrigger render={<Button />}>Open</SheetTrigger>
  <SheetContent>
    <SheetTitle>Order 1024</SheetTitle>
  </SheetContent>
</Sheet>`;

const sections: ComponentSection[] = [
  { id: "side", title: m.sheet_side_title, example: "sheet-side", text: m.sheet_side_text },
];

const parts: ComponentPart[] = [
  { name: "SheetTrigger", text: m.part_sheet_trigger },
  { name: "SheetContent", text: m.part_sheet_content },
  { name: "SheetTitle", text: m.part_sheet_title },
  { name: "SheetDescription", text: m.part_sheet_description },
  { name: "SheetFooter", text: m.part_sheet_footer },
  { name: "SheetClose", text: m.part_sheet_close },
];

const props: ComponentProp[] = [
  {
    name: "side",
    type: `"right" | "left" | "top" | "bottom"`,
    value: `"right"`,
    text: m.prop_sheet_side,
  },
  { name: "open", type: `boolean`, text: m.prop_sheet_open },
  { name: "onOpenChange", type: `(open: boolean) => void`, text: m.prop_sheet_on_open_change },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "SheetContent" }),
  },
];

export function SheetPage() {
  return (
    <ComponentPage
      name="Sheet"
      description={m.sheet_description()}
      baseUi="dialog"
      parts={parts}
      note={m.sheet_note()}
      usage={USAGE}
      example={Example}
      demo="sheet-demo"
      demoStill="sheet-still"
      sections={sections}
      props={props}
      prev={{ title: "Separator", to: "/docs/components/separator" }}
      next={{ title: "Skeleton", to: "/docs/components/skeleton" }}
    />
  );
}
