import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import { ComponentPage, type ComponentSection } from "@/pages/docs/components/component-page.tsx";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

const USAGE = `import { Kbd } from "@/components/ui/kbd";

<Kbd>Ctrl K</Kbd>`;

const sections: ComponentSection[] = [
  { id: "text", title: m.kbd_text_title, example: "kbd-text", text: m.kbd_text_text },
  { id: "button", title: m.kbd_button_title, example: "kbd-button", text: m.kbd_button_text },
];

export function KbdPage() {
  return (
    <ComponentPage
      name="Kbd"
      description={m.kbd_description()}
      element="kbd"
      usage={USAGE}
      example={Example}
      demo="kbd-demo"
      sections={sections}
      prev={{ title: "Input OTP", to: "/docs/components/input-otp" }}
      next={{ title: "Label", to: "/docs/components/label" }}
    />
  );
}
