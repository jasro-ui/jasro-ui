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

const USAGE = `import { Carousel } from "@/components/ui/carousel";

<Carousel aria-label="Photos">
  <img src="/1.jpg" alt="Sea" />
  <img src="/2.jpg" alt="Mountains" />
</Carousel>`;

const sections: ComponentSection[] = [
  {
    id: "several",
    title: m.carousel_several_title,
    example: "carousel-several",
    text: m.carousel_several_text,
  },
];

const props: ComponentProp[] = [
  { name: "children", type: `ReactNode`, text: m.prop_carousel_children },
  {
    name: "slideClassName",
    type: `string`,
    value: `"basis-full"`,
    text: m.prop_carousel_slide_class_name,
  },
  { name: "labels", type: `{ previous, next, slide }`, text: m.prop_carousel_labels },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function CarouselPage() {
  return (
    <ComponentPage
      name="Carousel"
      description={m.carousel_description()}
      element="section"

      usage={USAGE}
      example={Example}
      demo="carousel-demo"
      demoStill="carousel-still"
      sections={sections}
      props={props}
      prev={{ title: "Card", to: "/docs/components/card" }}
      next={{ title: "Checkbox", to: "/docs/components/checkbox" }}
    />
  );
}
