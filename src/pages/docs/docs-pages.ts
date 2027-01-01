import type { SidebarItem } from "@/components/sidebar.tsx";
import { m } from "@/paraglide/messages.js";

export interface DocsPageItem extends SidebarItem {
  description: string;
  /** Слова, по которым страницу находит поиск, кроме названия и описания. */
  words: string;
}

/**
 * Все страницы документации по порядку: для сайдбара и для поиска. Функция, а не константа: язык на
 * сервере свой у каждого запроса. Названия компонентов не переводим.
 */
export const getDocsGroups = (): { title: string; items: DocsPageItem[] }[] => [
  {
    title: m.sidebar_sections(),
    items: [
      // { title: m.sidebar_introduction() },
      // { title: m.sidebar_components() },
      // { title: "AI Elements" },
      {
        title: m.install_title(),
        to: "/docs/installation",
        description: m.install_description(),
        words: m.install_words(),
      },
      {
        title: "Update",
        to: "/docs/update",
        description: m.update_description(),
        words: m.update_words(),
      },
      {
        title: "Doctor",
        to: "/docs/doctor",
        description: m.doctor_description(),
        words: m.doctor_words(),
      },
      {
        title: "Architect",
        to: "/docs/architect",
        description: m.architect_description(),
        words: m.architect_words(),
      },
      {
        title: "Inspect",
        to: "/docs/inspect",
        description: m.inspect_description(),
        words: m.inspect_words(),
      },
      {
        title: "Preview",
        to: "/docs/preview",
        description: m.preview_description(),
        words: m.preview_words(),
      },
      {
        title: "Snap",
        to: "/docs/snap",
        description: m.snap_description(),
        words: m.snap_words(),
      },
      {
        title: "MCP",
        to: "/docs/mcp",
        description: m.mcp_description(),
        words: m.mcp_words(),
      },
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
      {
        title: "Accordion",
        to: "/docs/components/accordion",
        description: m.accordion_description(),
        words: m.accordion_words(),
      },
      {
        title: "Alert",
        to: "/docs/components/alert",
        description: m.alert_description(),
        words: m.alert_words(),
      },
      // { title: "Alert Dialog" },
      // { title: "Aspect Ratio" },
      {
        title: "Avatar",
        to: "/docs/components/avatar",
        description: m.avatar_description(),
        words: m.avatar_words(),
      },
      {
        title: "Badge",
        to: "/docs/components/badge",
        description: m.badge_description(),
        words: m.badge_words(),
      },
      {
        title: "Breadcrumb",
        to: "/docs/components/breadcrumb",
        description: m.breadcrumb_description(),
        words: m.breadcrumb_words(),
      },
      {
        title: "Button",
        to: "/docs/components/button",
        description: m.button_description(),
        words: m.button_words(),
      },
      // { title: "Button Group" },
      // { title: "Calendar" },
      {
        title: "Card",
        to: "/docs/components/card",
        description: m.card_description(),
        words: m.card_words(),
      },
      {
        title: "Carousel",
        to: "/docs/components/carousel",
        description: m.carousel_description(),
        words: m.carousel_words(),
      },
      {
        title: "Chart",
        to: "/docs/components/chart",
        description: m.chart_description(),
        words: m.chart_words(),
      },
      {
        title: "Checkbox",
        to: "/docs/components/checkbox",
        description: m.checkbox_description(),
        words: m.checkbox_words(),
      },
      {
        title: "Combobox",
        to: "/docs/components/combobox",
        description: m.combobox_description(),
        words: m.combobox_words(),
      },
      {
        title: "Command",
        to: "/docs/components/command",
        description: m.command_description(),
        words: m.command_words(),
      },
      {
        title: "Context Menu",
        to: "/docs/components/context-menu",
        description: m.context_menu_description(),
        words: m.context_menu_words(),
      },
      {
        title: "Date Picker",
        to: "/docs/components/date-picker",
        description: m.date_picker_description(),
        words: m.date_picker_words(),
      },
      {
        title: "Dialog",
        to: "/docs/components/dialog",
        description: m.dialog_description(),
        words: m.dialog_words(),
      },
      {
        title: "Dropdown",
        to: "/docs/components/dropdown",
        description: m.dropdown_description(),
        words: m.dropdown_words(),
      },
      // { title: "Field" },
      {
        title: "Empty",
        to: "/docs/components/empty",
        description: m.empty_description(),
        words: m.empty_words(),
      },
      {
        title: "File Upload",
        to: "/docs/components/file-upload",
        description: m.file_upload_description(),
        words: m.file_upload_words(),
      },
      {
        title: "Hover Card",
        to: "/docs/components/hover-card",
        description: m.hover_card_description(),
        words: m.hover_card_words(),
      },
      {
        title: "Input",
        to: "/docs/components/input",
        description: m.input_description(),
        words: m.input_words(),
      },
      // { title: "Input Group" },
      {
        title: "Input OTP",
        to: "/docs/components/input-otp",
        description: m.input_otp_description(),
        words: m.input_otp_words(),
      },
      {
        title: "Kbd",
        to: "/docs/components/kbd",
        description: m.kbd_description(),
        words: m.kbd_words(),
      },
      {
        title: "Label",
        to: "/docs/components/label",
        description: m.label_description(),
        words: m.label_words(),
      },
      {
        title: "Menubar",
        to: "/docs/components/menubar",
        description: m.menubar_description(),
        words: m.menubar_words(),
      },
      {
        title: "Number Input",
        to: "/docs/components/number-input",
        description: m.number_input_description(),
        words: m.number_input_words(),
      },
      {
        title: "Odometer",
        to: "/docs/components/odometer",
        description: m.odometer_description(),
        words: m.odometer_words(),
        isNew: true,
      },
      {
        title: "Pagination",
        to: "/docs/components/pagination",
        description: m.pagination_description(),
        words: m.pagination_words(),
      },
      {
        title: "Popover",
        to: "/docs/components/popover",
        description: m.popover_description(),
        words: m.popover_words(),
      },
      {
        title: "Progress",
        to: "/docs/components/progress",
        description: m.progress_description(),
        words: m.progress_words(),
      },
      {
        title: "Radio",
        to: "/docs/components/radio",
        description: m.radio_description(),
        words: m.radio_words(),
      },
      {
        title: "Rating",
        to: "/docs/components/rating",
        description: m.rating_description(),
        words: m.rating_words(),
      },
      {
        title: "Scroll Area",
        to: "/docs/components/scroll-area",
        description: m.scroll_area_description(),
        words: m.scroll_area_words(),
      },
      {
        title: "Select",
        to: "/docs/components/select",
        description: m.select_description(),
        words: m.select_words(),
      },
      {
        title: "Separator",
        to: "/docs/components/separator",
        description: m.separator_description(),
        words: m.separator_words(),
      },
      {
        title: "Sheet",
        to: "/docs/components/sheet",
        description: m.sheet_description(),
        words: m.sheet_words(),
      },
      {
        title: "Sidebar",
        to: "/docs/components/sidebar",
        description: m.sidebar_description(),
        words: m.sidebar_words(),
      },
      {
        title: "Skeleton",
        to: "/docs/components/skeleton",
        description: m.skeleton_description(),
        words: m.skeleton_words(),
      },
      {
        title: "Slider",
        to: "/docs/components/slider",
        description: m.slider_description(),
        words: m.slider_words(),
      },
      {
        title: "Stepper",
        to: "/docs/components/stepper",
        description: m.stepper_description(),
        words: m.stepper_words(),
      },
      {
        title: "Switch",
        to: "/docs/components/switch",
        description: m.switch_description(),
        words: m.switch_words(),
      },
      {
        title: "Table",
        to: "/docs/components/table",
        description: m.table_description(),
        words: m.table_words(),
      },
      {
        title: "Tabs",
        to: "/docs/components/tabs",
        description: m.tabs_description(),
        words: m.tabs_words(),
      },
      {
        title: "Tags Input",
        to: "/docs/components/tags-input",
        description: m.tags_input_description(),
        words: m.tags_input_words(),
      },
      {
        title: "Textarea",
        to: "/docs/components/textarea",
        description: m.textarea_description(),
        words: m.textarea_words(),
      },
      {
        title: "Toast",
        to: "/docs/components/toast",
        description: m.toast_description(),
        words: m.toast_words(),
      },
      {
        title: "Toggle Group",
        to: "/docs/components/toggle-group",
        description: m.toggle_group_description(),
        words: m.toggle_group_words(),
      },
      {
        title: "Tooltip",
        to: "/docs/components/tooltip",
        description: m.tooltip_description(),
        words: m.tooltip_words(),
      },
    ],
  },
  {
    title: m.sidebar_foundations(),
    items: [
      {
        title: m.colors_title(),
        to: "/docs/colors",
        description: m.colors_description(),
        words: m.colors_words(),
      },
      {
        title: "Typography",
        to: "/docs/components/typography",
        description: m.typography_description(),
        words: m.typography_words(),
      },
    ],
  },
];
