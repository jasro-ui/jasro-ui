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

const USAGE = `import { Progress } from "@/components/ui/progress";

<Progress label="Uploading" value={40} showValue />`;

const sections: ComponentSection[] = [
  {
    id: "unknown",
    title: m.progress_unknown_title,
    example: "progress-unknown",
    text: m.progress_unknown_text,
  },
];

const props: ComponentProp[] = [
  { name: "value", type: `number | null`, text: m.prop_progress_value },
  { name: "label", type: `ReactNode`, text: m.prop_progress_label },
  { name: "showValue", type: `boolean`, value: `false`, text: m.prop_progress_show_value },
  { name: "max", type: `number`, value: `100`, text: m.prop_progress_max },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function ProgressPage() {
  return (
    <ComponentPage
      name="Progress"
      description={m.progress_description()}
      baseUi="progress"

      usage={USAGE}
      example={Example}
      demo="progress-demo"
      demoStill="progress-still"
      sections={sections}
      props={props}
      prev={{ title: "Popover", to: "/docs/components/popover" }}
      next={{ title: "Radio", to: "/docs/components/radio" }}
    />
  );
}
