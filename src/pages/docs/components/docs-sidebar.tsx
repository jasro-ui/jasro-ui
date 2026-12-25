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
      // { title: "Badge" },
      // { title: "Breadcrumb" },
      { title: "Button", to: "/docs/components/button" },
      // { title: "Button Group" },
      // { title: "Calendar" },
      // { title: "Card" },
      // { title: "Carousel" },
      // { title: "Chart" },
      // { title: "Checkbox" },
      // { title: "Dialog" },
      // { title: "Dropdown Menu" },
      // { title: "Field" },
      // { title: "Input" },
      // { title: "Input Group" },
      // { title: "Label" },
      // { title: "Radio Group" },
      // { title: "Select" },
      // { title: "Separator" },
      // { title: "Sidebar" },
      // { title: "Switch" },
      // { title: "Table" },
      // { title: "Tabs" },
      // { title: "Textarea" },
      // { title: "Tooltip" },
    ],
  },
];

export function DocsSidebar() {
  return <Sidebar label={m.docs_nav_label()} groups={getGroups()} />;
}
