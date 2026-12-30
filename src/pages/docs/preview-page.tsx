import { Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { m } from "@/paraglide/messages.js";

const EXAMPLE = `// src/components/ui/tabs.preview.tsx
import { Tab, Tabs, TabsList, TabsPanel } from "./tabs";

export default function Preview() {
  return (
    <Tabs defaultValue="day">
      <TabsList>
        <Tab value="day">Day</Tab>
        <Tab value="week">Week</Tab>
      </TabsList>
      <TabsPanel value="day">12 orders</TabsPanel>
      <TabsPanel value="week">80 orders</TabsPanel>
    </Tabs>
  );
}`;

const sections = [
  { id: "open", title: m.preview_open_title },
  { id: "example", title: m.preview_example_title },
  { id: "limit", title: m.preview_limit_title },
];

export function PreviewPage() {
  return (
    <DocsPage
      title="Preview"
      description={m.preview_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: "Inspect", to: "/docs/inspect" }}
      next={{ title: "Snap", to: "/docs/snap" }}
    >
      <DocsSection id="open" title={m.preview_open_title()}>
        <Text>{m.preview_open_text()}</Text>
        <PackageCommand>preview login-01</PackageCommand>
        <Text>{m.preview_open_live()}</Text>
        <Text>{m.preview_open_all()}</Text>
        <PackageCommand>preview</PackageCommand>
      </DocsSection>

      <DocsSection id="example" title={m.preview_example_title()}>
        <Text>{m.preview_example_text()}</Text>
        <CodeBlock>{EXAMPLE}</CodeBlock>
      </DocsSection>

      <DocsSection id="limit" title={m.preview_limit_title()}>
        <Text>{m.preview_limit_text()}</Text>
      </DocsSection>
    </DocsPage>
  );
}
