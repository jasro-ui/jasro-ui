import type { ComponentType } from "react";

import { createExamples } from "@/pages/docs/components/component-example.tsx";
import { CodeBlock, DocsSection, InlineCode } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import type { TocItem } from "@/pages/docs/components/docs-toc.tsx";
import { m } from "@/paraglide/messages.js";

// Исходник каждого примера показывается на вкладке «Код»
const ComponentExample = createExamples(
  import.meta.glob<ComponentType>("./examples/*.tsx", { eager: true, import: "default" }),
  import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

const USAGE = `import { Button } from "@/components/ui/button";

<Button variant="outline">Save</Button>`;

const examples = [
  {
    id: "primary",
    title: () => "Primary",
    name: "button-default",
    text: m.button_primary_text,
  },
  { id: "outline", title: () => "Outline", name: "button-outline", text: m.button_outline_text },
  { id: "ghost", title: () => "Ghost", name: "button-ghost", text: m.button_ghost_text },
  { id: "danger", title: () => "Danger", name: "button-danger", text: m.button_danger_text },
  { id: "size", title: () => "Size", name: "button-size", text: m.button_size_text },
  {
    id: "with-icon",
    title: m.button_with_icon_title,
    name: "button-with-icon",
    text: m.button_with_icon_text,
  },
  { id: "disabled", title: m.button_disabled_title, name: "button-disabled" },
];

const props = [
  { name: "variant", type: `"primary" | "outline" | "ghost" | "danger"`, value: `"primary"` },
  { name: "size", type: `"sm" | "md" | "lg"`, value: `"md"` },
  { name: "type", type: `"button" | "submit" | "reset"`, value: `"button"` },
  { name: "disabled", type: "boolean", value: "false" },
];

export function ButtonPage() {
  const toc: TocItem[] = [
    { id: "installation", title: m.button_installation() },
    { id: "usage", title: m.button_usage() },
    { id: "examples", title: m.button_examples() },
    ...examples.map(({ id, title }) => ({ id, title: title() })),
    { id: "api-reference", title: m.button_api() },
  ];

  return (
    <DocsPage
      title="Button"
      description={m.button_description()}
      toc={toc}
      prev={{ title: m.install_title(), to: "/docs/installation" }}
    >
      <ComponentExample name="button-demo" />

      <DocsSection id="installation" title={m.button_installation()}>
        <CodeBlock>npx jasro-ui add button</CodeBlock>
      </DocsSection>

      <DocsSection id="usage" title={m.button_usage()}>
        <CodeBlock>{USAGE}</CodeBlock>
      </DocsSection>

      <DocsSection id="examples" title={m.button_examples()}>
        {examples.map(({ id, title, name, text }) => (
          <DocsSection key={id} id={id} title={title()} level={3}>
            {text && <p>{text()}</p>}
            <ComponentExample name={name} />
          </DocsSection>
        ))}
      </DocsSection>

      <DocsSection id="api-reference" title={m.button_api()}>
        <p>
          {m.button_api_text_before()} <InlineCode>Button</InlineCode> {m.button_api_text_after()}
        </p>
        <div className="w-full overflow-x-auto rounded-2xl border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th className="p-3 font-semibold">{m.button_api_prop()}</th>
                <th className="p-3 font-semibold">{m.button_api_type()}</th>
                <th className="p-3 font-semibold">{m.button_api_default()}</th>
              </tr>
            </thead>
            <tbody>
              {props.map(({ name, type, value }) => (
                <tr key={name} className="border-t align-top">
                  <td className="p-3">
                    <InlineCode>{name}</InlineCode>
                  </td>
                  <td className="p-3 font-mono text-xs leading-6">{type}</td>
                  <td className="p-3 font-mono text-xs leading-6">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocsSection>
    </DocsPage>
  );
}
