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

const USAGE = `import { DatePicker } from "@/components/ui/date-picker";

<DatePicker value={date} onValueChange={setDate} />`;

const sections: ComponentSection[] = [
  {
    id: "limits",
    title: m.date_picker_limits_title,
    example: "date-picker-limits",
    text: m.date_picker_limits_text,
  },
  {
    id: "locale",
    title: m.date_picker_locale_title,
    example: "date-picker-locale",
    text: m.date_picker_locale_text,
  },
  {
    id: "calendar",
    title: m.date_picker_calendar_title,
    example: "date-picker-calendar",
    text: m.date_picker_calendar_text,
  },
];

const parts: ComponentPart[] = [{ name: "Calendar", text: m.part_date_picker_calendar }];

const props: ComponentProp[] = [
  { name: "value", type: `Date | null`, text: m.prop_date_picker_value },
  { name: "defaultValue", type: `Date | null`, text: m.prop_date_picker_default_value },
  { name: "onValueChange", type: `(date: Date) => void`, text: m.prop_date_picker_on_value_change },
  { name: "min", type: `Date`, text: m.prop_date_picker_min },
  { name: "max", type: `Date`, text: m.prop_date_picker_max },
  { name: "isDisabled", type: `(date: Date) => boolean`, text: m.prop_date_picker_is_disabled },
  { name: "locale", type: `string`, value: `"en-US"`, text: m.prop_date_picker_locale },
  {
    name: "weekStart",
    type: `0 | 1 | 2 | 3 | 4 | 5 | 6`,
    value: `1`,
    text: m.prop_date_picker_week_start,
  },
  {
    name: "format",
    type: `Intl.DateTimeFormatOptions`,
    value: `{ dateStyle: "medium" }`,
    text: m.prop_date_picker_format,
  },
  {
    name: "placeholder",
    type: `string`,
    value: `"Choose a date"`,
    text: m.prop_date_picker_placeholder,
  },
  { name: "labels", type: `{ previous, next, month, year }`, text: m.prop_date_picker_labels },
  { name: "name", type: `string`, text: m.prop_date_picker_name },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
  { name: "disabled", type: `boolean`, value: `false`, text: m.prop_disabled },
];

export function DatePickerPage() {
  return (
    <ComponentPage
      name="Date Picker"
      description={m.date_picker_description()}
      baseUi="popover"
      parts={parts}
      note={m.date_picker_note()}
      usage={USAGE}
      example={Example}
      demo="date-picker-demo"
      demoStill="date-picker-still"
      sections={sections}
      props={props}
      prev={{ title: "Context Menu", to: "/docs/components/context-menu" }}
      next={{ title: "Dialog", to: "/docs/components/dialog" }}
    />
  );
}
