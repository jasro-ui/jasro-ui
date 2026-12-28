import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import { ComponentPage, type ComponentSection } from "@/pages/docs/components/component-page.tsx";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const Example = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

const USAGE = `import { Card } from "@/components/ui/card";

<Card>Any content</Card>`;

const sections: ComponentSection[] = [
  {
    id: "actions",
    title: m.card_actions_title,
    example: "card-actions",
    text: m.card_actions_text,
  },
  { id: "grid", title: m.card_grid_title, example: "card-grid", text: m.card_grid_text },
  { id: "form", title: m.card_form_title, example: "card-form", text: m.card_form_text },
];

export function CardPage() {
  return (
    <ComponentPage
      name="Card"
      description={m.card_description()}
      element="div"
      usage={USAGE}
      example={Example}
      demo="card-demo"
      sections={sections}

      prev={{ title: "Button", to: "/docs/components/button" }}
      next={{ title: "Carousel", to: "/docs/components/carousel" }}
    />
  );
}
