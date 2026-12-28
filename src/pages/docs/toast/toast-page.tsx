import { Toaster } from "@jasro/toast.tsx";
import { type ComponentType, useState } from "react";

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

const USAGE = `// Once, next to the root of the app
import { Toaster } from "@/components/ui/toast";

<Toaster />

// Anywhere in the code
import { toast } from "@/components/ui/toast";

toast.add({ title: "Saved" });`;

const sections: ComponentSection[] = [
  { id: "action", title: m.toast_action_title, example: "toast-action", text: m.toast_action_text },
  { id: "error", title: m.toast_error_title, example: "toast-error", text: m.toast_error_text },
  {
    id: "promise",
    title: m.toast_promise_title,
    example: "toast-promise",
    text: m.toast_promise_text,
  },
];

const parts: ComponentPart[] = [
  { name: "Toaster", text: m.part_toaster },
  { name: "toast.add", text: m.part_toast_add },
  { name: "toast.promise", text: m.part_toast_promise },
  { name: "toast.close", text: m.part_toast_close },
];

const props: ComponentProp[] = [
  { name: "title", type: `ReactNode`, text: m.prop_toast_title },
  { name: "description", type: `ReactNode`, text: m.prop_toast_description },
  { name: "type", type: `"error" | string`, text: m.prop_toast_type },
  { name: "timeout", type: `number`, value: `5000`, text: m.prop_toast_timeout },
  { name: "limit", type: `number`, value: `3`, text: m.prop_toast_limit },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "Toaster" }),
  },
];

export function ToastPage() {
  // В примере без анимации есть свой Toaster, а на странице должен быть один
  const [animated, setAnimated] = useState(true);

  return (
    <>
      <ComponentPage
        name="Toast"
        description={m.toast_description()}
        baseUi="toast"
        parts={parts}

        usage={USAGE}
        example={Example}
        demo="toast-demo"
        demoStill="toast-still"
        onDemoAnimationChange={setAnimated}
        sections={sections}
        props={props}
        prev={{ title: "Textarea", to: "/docs/components/textarea" }}
        next={{ title: "Toggle Group", to: "/docs/components/toggle-group" }}
      />
      {animated && <Toaster closeLabel={m.toaster_close()} />}
    </>
  );
}
