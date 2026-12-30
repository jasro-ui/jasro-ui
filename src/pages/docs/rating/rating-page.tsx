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

const USAGE = `import { Rating } from "@/components/ui/rating";

<Rating name="mark" aria-label="Your mark" />`;

const sections: ComponentSection[] = [
  {
    id: "read-only",
    title: m.rating_read_only_title,
    example: "rating-read-only",
    text: m.rating_read_only_text,
  },
  {
    id: "sizes",
    title: m.rating_sizes_title,
    example: "rating-sizes",
  },
  {
    id: "disabled",
    title: m.rating_disabled_title,
    example: "rating-disabled",
  },
];

const props: ComponentProp[] = [
  { name: "value", type: `number`, text: m.prop_rating_value },
  { name: "defaultValue", type: `number`, value: `0`, text: m.prop_rating_default_value },
  { name: "onValueChange", type: `(value: number) => void`, text: m.prop_rating_on_value_change },
  { name: "max", type: `number`, value: `5`, text: m.prop_rating_max },
  { name: "size", type: `"sm" | "md" | "lg"`, value: `"md"`, text: m.prop_rating_size },
  { name: "readOnly", type: `boolean`, value: `false`, text: m.prop_rating_read_only },
  { name: "name", type: `string`, text: m.prop_rating_name },
  {
    name: "starLabel",
    type: `(value: number, max: number) => string`,
    text: m.prop_rating_star_label,
  },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function RatingPage() {
  return (
    <ComponentPage
      name="Rating"
      description={m.rating_description()}
      hasHtml={false}
      element="div"
      usage={USAGE}
      example={Example}
      demo="rating-demo"
      demoStill="rating-still"
      sections={sections}
      props={props}
      prev={{ title: "Radio", to: "/docs/components/radio" }}
      next={{ title: "Scroll Area", to: "/docs/components/scroll-area" }}
    />
  );
}
