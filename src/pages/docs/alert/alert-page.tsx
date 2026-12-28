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

const USAGE = `import { Alert } from "@/components/ui/alert";

<Alert title="The trial ends on Friday">Choose a plan.</Alert>`;

const sections: ComponentSection[] = [
  { id: "danger", title: m.alert_danger_title, example: "alert-danger", text: m.alert_danger_text },
  { id: "action", title: m.alert_action_title, example: "alert-action", text: m.alert_action_text },
];

const props: ComponentProp[] = [
  { name: "variant", type: `"default" | "danger"`, value: `"default"`, text: m.prop_alert_variant },
  { name: "title", type: `ReactNode`, text: m.prop_alert_title },
  { name: "icon", type: `ReactNode`, text: m.prop_alert_icon },
  { name: "children", type: `ReactNode`, text: m.prop_alert_children },
];

export function AlertPage() {
  return (
    <ComponentPage
      name="Alert"
      description={m.alert_description()}
      element="div"

      usage={USAGE}
      example={Example}
      demo="alert-demo"

      sections={sections}
      props={props}
      prev={{ title: "Accordion", to: "/docs/components/accordion" }}
      next={{ title: "Avatar", to: "/docs/components/avatar" }}
    />
  );
}
