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

const USAGE = `import { Command, CommandItem } from "@/components/ui/command";

<Command placeholder="Search for an action">
  <CommandItem value="New file" onClick={createFile}>New file</CommandItem>
  <CommandItem value="Settings" onClick={openSettings}>Settings</CommandItem>
</Command>`;

const sections: ComponentSection[] = [
  {
    id: "dialog",
    title: m.command_dialog_title,
    example: "command-dialog",
    text: m.command_dialog_text,
  },
  {
    id: "links",
    title: m.command_links_title,
    example: "command-links",
    text: m.command_links_text,
  },
];

const parts: ComponentPart[] = [
  { name: "CommandItem", text: m.part_command_item },
  { name: "CommandGroup", text: m.part_command_group },
];

const props: ComponentProp[] = [
  { name: "placeholder", type: `string`, text: m.prop_command_placeholder },
  { name: "empty", type: `ReactNode`, value: `"Nothing found"`, text: m.prop_command_empty },
  { name: "label", type: `string`, text: m.prop_command_label },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
  { name: "value", type: `string`, text: m.prop_command_value },
  { name: "keywords", type: `string`, text: m.prop_command_keywords },
  { name: "onClick", type: `(event) => void`, text: m.prop_command_click },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_command_disabled },
];

export function CommandPage() {
  return (
    <ComponentPage
      name="Command"
      description={m.command_description()}
      baseUi="autocomplete"
      parts={parts}
      note={m.command_note()}
      usage={USAGE}
      example={Example}
      demo="command-demo"
      demoStill="command-still"
      sections={sections}
      props={props}
      prev={{ title: "Combobox", to: "/docs/components/combobox" }}
      next={{ title: "Context Menu", to: "/docs/components/context-menu" }}
    />
  );
}
