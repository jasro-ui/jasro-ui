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

const USAGE = `import { Heading, Text } from "@/components/ui/typography";

<Heading level={1}>Page title</Heading>
<Text muted>A short description</Text>`;

const sections: ComponentSection[] = [
  {
    id: "headings",
    title: m.typography_headings_title,
    example: "typography-headings",
    text: m.typography_headings_text,
  },
  {
    id: "text",
    title: m.typography_text_title,
    example: "typography-text",
    text: m.typography_text_text,
  },
  {
    id: "muted",
    title: m.typography_muted_title,
    example: "typography-muted",
    text: m.typography_muted_text,
  },
  {
    id: "link",
    title: m.typography_link_title,
    example: "typography-link",
    text: m.typography_link_text,
  },
  {
    id: "code",
    title: m.typography_code_title,
    example: "typography-code",
    text: m.typography_code_text,
  },
];

const parts: ComponentPart[] = [
  { name: "Heading", text: m.part_heading },
  { name: "Text", text: m.part_text },
  { name: "TextLink", text: m.part_text_link },
  { name: "Code", text: m.part_code },
];

const props: ComponentProp[] = [
  { name: "level", type: `1 | 2 | 3 | 4`, value: `2`, text: m.prop_heading_level },
  { name: "size", type: `1 | 2 | 3 | 4`, value: `level`, text: m.prop_heading_size },
  { name: "size", type: `"xs" | "sm" | "md" | "lg"`, value: `"md"`, text: m.prop_text_size },
  { name: "muted", type: `boolean`, value: `false`, text: m.prop_text_muted },
  { name: "as", type: `"p" | "span" | "div"`, value: `"p"`, text: m.prop_text_as },
  {
    name: "variant",
    type: `"underline" | "hover" | "muted"`,
    value: `"underline"`,
    text: m.prop_text_link_variant,
  },
];

export function TypographyPage() {
  return (
    <ComponentPage
      name="Typography"
      description={m.typography_description()}
      parts={parts}
      usage={USAGE}
      example={Example}
      demo="typography-demo"
      sections={sections}
      props={props}
      prev={{ title: m.colors_title(), to: "/docs/colors" }}
    />
  );
}
