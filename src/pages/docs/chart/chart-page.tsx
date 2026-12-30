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

const USAGE = `import { LineChart } from "@/components/ui/chart";

const data = [
  { month: "Jan", sales: 4200 },
  { month: "Feb", sales: 3900 },
  { month: "Mar", sales: 5100 },
];

<LineChart data={data} x="month" series={[{ key: "sales", label: "Sales" }]} />`;

const sections: ComponentSection[] = [
  { id: "line", title: m.chart_line_title, example: "chart-line", text: m.chart_line_text },
  { id: "bars", title: m.chart_bars_title, example: "chart-bars", text: m.chart_bars_text },
  {
    id: "stacked",
    title: m.chart_stacked_title,
    example: "chart-stacked",
    text: m.chart_stacked_text,
  },
  {
    id: "horizontal",
    title: m.chart_horizontal_title,
    example: "chart-horizontal",
    text: m.chart_horizontal_text,
  },
  { id: "pie", title: m.chart_pie_title, example: "chart-pie", text: m.chart_pie_text },
  { id: "format", title: m.chart_format_title, example: "chart-format", text: m.chart_format_text },
  { id: "small", title: m.chart_small_title, example: "chart-small", text: m.chart_small_text },
  {
    id: "calendar",
    title: m.chart_calendar_title,
    example: "chart-calendar",
    text: m.chart_calendar_text,
  },
];

const parts: ComponentPart[] = [
  { name: "LineChart", text: m.part_line_chart },
  { name: "AreaChart", text: m.part_area_chart },
  { name: "BarChart", text: m.part_bar_chart },
  { name: "PieChart", text: m.part_pie_chart },
  { name: "SmallChart", text: m.part_small_chart },
  { name: "CalendarChart", text: m.part_calendar_chart },
];

const props: ComponentProp[] = [
  { name: "data", type: `Item[]`, text: m.prop_chart_data },
  { name: "x", type: `string`, text: m.prop_chart_x },
  { name: "series", type: `{ key, label, color?, dashed? }[]`, text: m.prop_chart_series },
  { name: "format", type: `(value: number) => string`, text: m.prop_chart_format },
  { name: "stacked", type: `boolean`, value: `false`, text: m.prop_chart_stacked },
  { name: "horizontal", type: `boolean`, value: `false`, text: m.prop_chart_horizontal },
  { name: "legend", type: `boolean`, text: m.prop_chart_legend },
  { name: "grid", type: `boolean`, value: `true`, text: m.prop_chart_grid },
  { name: "axis", type: `boolean`, value: `true`, text: m.prop_chart_axis },
  { name: "max", type: `number`, text: m.prop_chart_max },
  { name: "children", type: `ReactNode`, text: m.prop_chart_children },
  { name: "animated", type: `boolean`, value: `true`, text: m.prop_animated },
];

export function ChartPage() {
  return (
    <ComponentPage
      name="Chart"
      description={m.chart_description()}
      element="div"
      // Графики рисуют скрипты: обычного HTML у них нет
      hasHtml={false}
      parts={parts}
      note={m.chart_note()}
      usage={USAGE}
      example={Example}
      demo="chart-demo"
      demoStill="chart-still"
      sections={sections}
      props={props}
      prev={{ title: "Carousel", to: "/docs/components/carousel" }}
      next={{ title: "Checkbox", to: "/docs/components/checkbox" }}
    />
  );
}
