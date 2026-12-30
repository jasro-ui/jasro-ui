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

const USAGE = `import { Skeleton } from "@/components/ui/skeleton";

<Skeleton className="h-8 w-40" />`;

const sections: ComponentSection[] = [
  {
    id: "card",
    title: m.skeleton_card_title,
    example: "skeleton-card",
    text: m.skeleton_card_text,
  },
];

const props: ComponentProp[] = [
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function SkeletonPage() {
  return (
    <ComponentPage
      name="Skeleton"
      description={m.skeleton_description()}
      element="div"

      usage={USAGE}
      example={Example}
      demo="skeleton-demo"
      demoStill="skeleton-still"
      sections={sections}
      props={props}
      prev={{ title: "Sidebar", to: "/docs/components/sidebar" }}
      next={{ title: "Slider", to: "/docs/components/slider" }}
    />
  );
}
