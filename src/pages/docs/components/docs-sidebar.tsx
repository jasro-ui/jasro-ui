import { Sidebar, type SidebarGroup } from "@/components/sidebar.tsx";
import { m } from "@/paraglide/messages.js";

/** Функция, а не константа: язык на сервере свой у каждого запроса. Названия компонентов не переводим. */
const getGroups = (): SidebarGroup[] => [
  {
    title: m.sidebar_sections(),
    items: [
      // { title: m.sidebar_introduction() },
      // { title: m.sidebar_components() },
      // { title: "AI Elements" },
      { title: m.install_title(), to: "/docs/installation" },
      // { title: m.sidebar_theming() },
      // { title: "CLI" },
      // { title: "Typeset" },
      // { title: m.sidebar_skills() },
      // { title: m.sidebar_registry() },
      // { title: m.sidebar_changelog() },
    ],
  },
  {
    title: m.sidebar_components(),
    items: [
      // { title: "Accordion" },
      // { title: "Alert" },
      // { title: "Alert Dialog" },
      // { title: "Aspect Ratio" },
      // { title: "Avatar" },
      { title: "Badge", to: "/docs/components/badge" },
      { title: "Beta", to: "/docs/components/beta" },
      // { title: "Breadcrumb" },
      { title: "Button", to: "/docs/components/button" },
      // { title: "Button Group" },
      // { title: "Calendar" },
      { title: "Card", to: "/docs/components/card" },
      // { title: "Carousel" },
      // { title: "Chart" },
      { title: "Checkbox", to: "/docs/components/checkbox" },
      { title: "Dialog", to: "/docs/components/dialog" },
      { title: "Dropdown", to: "/docs/components/dropdown" },
      // { title: "Field" },
      { title: "Input", to: "/docs/components/input" },
      // { title: "Input Group" },
      { title: "Label", to: "/docs/components/label" },
      { title: "Radio", to: "/docs/components/radio" },
      { title: "Select", to: "/docs/components/select" },
      // { title: "Separator" },
      // { title: "Sidebar" },
      { title: "Switch", to: "/docs/components/switch" },
      // { title: "Table" },
      { title: "Tabs", to: "/docs/components/tabs" },
      { title: "Textarea", to: "/docs/components/textarea" },
      { title: "Toast", to: "/docs/components/toast" },
      { title: "Tooltip", to: "/docs/components/tooltip" },
    ],
  },
];

export function DocsSidebar() {
  return <Sidebar label={m.docs_nav_label()} groups={getGroups()} />;
}
