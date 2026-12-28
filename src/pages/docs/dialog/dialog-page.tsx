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
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

<Dialog>
  <DialogTrigger render={<Button />}>Open</DialogTrigger>
  <DialogContent>
    <DialogTitle>Title</DialogTitle>
  </DialogContent>
</Dialog>`;

const sections: ComponentSection[] = [
  {
    id: "confirm",
    title: m.dialog_confirm_title,
    example: "dialog-confirm",
    text: m.dialog_confirm_text,
  },
  { id: "long", title: m.dialog_long_title, example: "dialog-long", text: m.dialog_long_text },
];

const parts: ComponentPart[] = [
  { name: "Dialog", text: m.part_dialog },
  { name: "DialogTrigger", text: m.part_dialog_trigger },
  { name: "DialogContent", text: m.part_dialog_content },
  { name: "DialogTitle", text: m.part_dialog_title },
  { name: "DialogDescription", text: m.part_dialog_description },
  { name: "DialogFooter", text: m.part_dialog_footer },
  { name: "DialogClose", text: m.part_dialog_close },
];

const props: ComponentProp[] = [
  { name: "open", type: `boolean`, text: m.prop_dialog_open },
  { name: "onOpenChange", type: `(open: boolean) => void`, text: m.prop_dialog_on_open_change },
  { name: "render", type: `ReactElement`, text: m.prop_dialog_render },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "DialogContent" }),
  },
];

export function DialogPage() {
  return (
    <ComponentPage
      name="Dialog"
      description={m.dialog_description()}
      baseUi="dialog"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="dialog-demo"
      demoStill="dialog-still"
      sections={sections}
      props={props}
      prev={{ title: "Date Picker", to: "/docs/components/date-picker" }}
      next={{ title: "Dropdown", to: "/docs/components/dropdown" }}
    />
  );
}
