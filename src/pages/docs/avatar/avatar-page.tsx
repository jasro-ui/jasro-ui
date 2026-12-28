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

const USAGE = `import { Avatar } from "@/components/ui/avatar";

<Avatar name="Aziza Karimova" src="/aziza.jpg" />`;

const sections: ComponentSection[] = [
  { id: "size", title: m.avatar_size_title, example: "avatar-size", text: m.avatar_size_text },
  { id: "group", title: m.avatar_group_title, example: "avatar-group", text: m.avatar_group_text },
  { id: "icon", title: m.avatar_icon_title, example: "avatar-icon", text: m.avatar_icon_text },
];

const parts: ComponentPart[] = [{ name: "AvatarGroup", text: m.part_avatar_group }];

const props: ComponentProp[] = [
  { name: "name", type: `string`, text: m.prop_avatar_name },
  { name: "src", type: `string`, text: m.prop_avatar_src },
  {
    name: "size",
    type: `"xs" | "sm" | "md" | "lg" | "xl"`,
    value: `"md"`,
    text: m.prop_avatar_size,
  },
  { name: "children", type: `ReactNode`, text: m.prop_avatar_children },
];

export function AvatarPage() {
  return (
    <ComponentPage
      name="Avatar"
      description={m.avatar_description()}
      baseUi="avatar"
      parts={parts}

      usage={USAGE}
      example={Example}
      demo="avatar-demo"

      sections={sections}
      props={props}
      prev={{ title: "Alert", to: "/docs/components/alert" }}
      next={{ title: "Badge", to: "/docs/components/badge" }}
    />
  );
}
