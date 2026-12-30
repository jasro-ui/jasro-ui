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

const USAGE = `import { Pagination } from "@/components/ui/pagination";

<Pagination page={page} count={12} onPageChange={setPage} />`;

const sections: ComponentSection[] = [
  {
    id: "links",
    title: m.pagination_links_title,
    example: "pagination-links",
    text: m.pagination_links_text,
  },
];

const props: ComponentProp[] = [
  { name: "page", type: `number`, text: m.prop_pagination_page },
  { name: "count", type: `number`, text: m.prop_pagination_count },
  { name: "onPageChange", type: `(page: number) => void`, text: m.prop_pagination_on_page_change },
  { name: "getHref", type: `(page: number) => string`, text: m.prop_pagination_get_href },
  { name: "labels", type: `{ nav, previous, next, page }`, text: m.prop_pagination_labels },
];

export function PaginationPage() {
  return (
    <ComponentPage
      name="Pagination"
      description={m.pagination_description()}
      element="nav"

      usage={USAGE}
      example={Example}
      demo="pagination-demo"

      sections={sections}
      props={props}
      prev={{ title: "Number Input", to: "/docs/components/number-input" }}
      next={{ title: "Popover", to: "/docs/components/popover" }}
    />
  );
}
