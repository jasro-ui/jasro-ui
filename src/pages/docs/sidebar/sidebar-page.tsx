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

const USAGE = `import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger,
} from "@/components/ui/sidebar";

<SidebarLayout>
  <Sidebar label="Acme">
    <SidebarContent>
      <SidebarGroup title="Shop">
        <SidebarItem href="/" icon={<HomeIcon />} current>Home</SidebarItem>
        <SidebarItem href="/orders" icon={<InboxIcon />}>Orders</SidebarItem>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <main className="min-w-0 flex-1 p-4">
    <SidebarTrigger />
  </main>
</SidebarLayout>`;

const sections: ComponentSection[] = [
  {
    id: "icons",
    title: m.sidebar_icons_title,
    example: "sidebar-icons",
    text: m.sidebar_icons_text,
  },
  { id: "menu", title: m.sidebar_menu_title, example: "sidebar-menu", text: m.sidebar_menu_text },
  {
    id: "right",
    title: m.sidebar_right_title,
    example: "sidebar-right",
    text: m.sidebar_right_text,
  },
  {
    id: "phone",
    title: m.sidebar_phone_title,
    example: "sidebar-phone",
    text: m.sidebar_phone_text,
  },
];

const parts: ComponentPart[] = [
  { name: "SidebarLayout", text: m.part_sidebar_layout },
  { name: "Sidebar", text: m.part_sidebar },
  { name: "SidebarHeader", text: m.part_sidebar_header },
  { name: "SidebarContent", text: m.part_sidebar_content },
  { name: "SidebarGroup", text: m.part_sidebar_group },
  { name: "SidebarItem", text: m.part_sidebar_item },
  { name: "SidebarMenu", text: m.part_sidebar_menu },
  { name: "SidebarFooter", text: m.part_sidebar_footer },
  { name: "SidebarTrigger", text: m.part_sidebar_trigger },
  { name: "useSidebar", text: m.part_use_sidebar },
];

const props: ComponentProp[] = [
  { name: "defaultOpen", type: `boolean`, value: `true`, text: m.prop_sidebar_default_open },
  { name: "open", type: `boolean`, text: m.prop_sidebar_open },
  { name: "onOpenChange", type: `(open: boolean) => void`, text: m.prop_sidebar_on_open_change },
  { name: "shortcut", type: `string`, text: m.prop_sidebar_shortcut },
  { name: "contained", type: `boolean`, value: `false`, text: m.prop_sidebar_contained },
  { name: "side", type: `"left" | "right"`, value: `"left"`, text: m.prop_sidebar_side },
  { name: "label", type: `string`, value: `"Menu"`, text: m.prop_sidebar_label },
  { name: "icon", type: `ReactNode`, text: m.prop_sidebar_icon },
  { name: "current", type: `boolean`, value: `false`, text: m.prop_sidebar_current },
  { name: "badge", type: `ReactNode`, text: m.prop_sidebar_badge },
  { name: "render", type: `ReactElement`, text: m.prop_sidebar_render },
  {
    name: "animated",
    type: `boolean`,
    value: `true`,
    text: () => m.prop_animated_part({ part: "SidebarLayout" }),
  },
];

export function SidebarPage() {
  return (
    <ComponentPage
      name="Sidebar"
      description={m.sidebar_description()}
      baseUi="collapsible"
      parts={parts}
      note={m.sidebar_note()}
      usage={USAGE}
      example={Example}
      demo="sidebar-demo"
      demoStill="sidebar-still"
      previewClassName="p-0"
      sections={sections}
      props={props}
      prev={{ title: "Sheet", to: "/docs/components/sheet" }}
      next={{ title: "Skeleton", to: "/docs/components/skeleton" }}
    />
  );
}
