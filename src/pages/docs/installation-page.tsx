import { CodeBlock, DocsSection, InlineCode } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import type { TocItem } from "@/pages/docs/components/docs-toc.tsx";
import { m } from "@/paraglide/messages.js";

const USAGE = `import { Button } from "./components/ui/button";

export default function App() {
  return <Button variant="outline">Save</Button>;
}`;

const sections = [
  { id: "init", title: m.install_init_title },
  { id: "add-component", title: m.install_add_title },
  { id: "usage", title: m.install_usage_title },
];

export function InstallationPage() {
  const tocItems: TocItem[] = sections.map(({ id, title }) => ({
    id,
    title: title(),
  }));

  return (
    <DocsPage
      title={m.install_title()}
      description={m.install_description()}
      toc={tocItems}
      next={{ title: "Button", to: "/docs/components/button" }}
    >
      <p className="border-l-4 border-primary bg-accent px-4 py-3 text-sm leading-relaxed">
        <strong className="font-semibold">{m.install_tip_label()}</strong> {m.install_tip_text()}
      </p>

      <DocsSection id="init" title={m.install_init_title()}>
        <p>{m.install_init_text()}</p>
        <CodeBlock>npx jasro-ui init</CodeBlock>
        <p>
          {m.install_init_result_before()} <InlineCode>jasro.json</InlineCode>{" "}
          {m.install_init_result_middle()} <InlineCode>jasro.css</InlineCode>{" "}
          {m.install_init_result_after()}
        </p>
      </DocsSection>

      <DocsSection id="add-component" title={m.install_add_title()}>
        <p>{m.install_add_text()}</p>
        <CodeBlock>npx jasro-ui add button</CodeBlock>
        <p>{m.install_add_list()}</p>
        <CodeBlock>npx jasro-ui add</CodeBlock>
      </DocsSection>

      <DocsSection id="usage" title={m.install_usage_title()}>
        <p>{m.install_usage_text()}</p>
        <CodeBlock>{USAGE}</CodeBlock>
      </DocsSection>
    </DocsPage>
  );
}
