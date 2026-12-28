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

const USAGE = `import { Table } from "@/components/ui/table";

<Table>
  <thead><tr><th>Name</th></tr></thead>
  <tbody><tr><td>Aziza</td></tr></tbody>
</Table>`;

const sections: ComponentSection[] = [
  { id: "select", title: m.table_select_title, example: "table-select", text: m.table_select_text },
  { id: "footer", title: m.table_footer_title, example: "table-footer", text: m.table_footer_text },
];

const props: ComponentProp[] = [
  { name: "aria-selected", type: `boolean`, text: m.prop_table_aria_selected },
];

export function TablePage() {
  return (
    <ComponentPage
      name="Table"
      description={m.table_description()}
      element="table"

      note={m.table_note()}
      usage={USAGE}
      example={Example}
      demo="table-demo"

      sections={sections}
      props={props}
      prev={{ title: "Switch", to: "/docs/components/switch" }}
      next={{ title: "Tabs", to: "/docs/components/tabs" }}
    />
  );
}
