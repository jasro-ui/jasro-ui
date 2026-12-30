import { Table } from "@jasro/table.tsx";
import { Code, Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { m } from "@/paraglide/messages.js";

const CONFIG = `import { jasroInspect } from "jasro-ui/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [jasroInspect(), react()],
});`;

const places = [
  { name: "Only here", text: m.inspect_where_here },
  { name: "Everywhere", text: m.inspect_where_all },
];

const sections = [
  { id: "connect", title: m.inspect_connect_title },
  { id: "use", title: m.inspect_use_title },
  { id: "where", title: m.inspect_where_title },
  { id: "limit", title: m.inspect_limit_title },
];

export function InspectPage() {
  return (
    <DocsPage
      title="Inspect"
      description={m.inspect_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: "Architect", to: "/docs/architect" }}
      next={{ title: "Preview", to: "/docs/preview" }}
    >
      <DocsSection id="connect" title={m.inspect_connect_title()}>
        <Text>{m.inspect_connect_text()}</Text>
        <PackageCommand>inspect</PackageCommand>
        <Text>{m.inspect_connect_hand()}</Text>
        <CodeBlock>{CONFIG}</CodeBlock>
      </DocsSection>

      <DocsSection id="use" title={m.inspect_use_title()}>
        <Text>{m.inspect_use_text()}</Text>
        <Text>{m.inspect_use_file()}</Text>
      </DocsSection>

      <DocsSection id="where" title={m.inspect_where_title()}>
        <Text>{m.inspect_where_text()}</Text>
        <Table>
          <tbody>
            {places.map(({ name, text }) => (
              <tr key={name} className="align-top">
                <td className="whitespace-nowrap">
                  <Code>{name}</Code>
                </td>
                <td>
                  <Text size="sm">{text()}</Text>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </DocsSection>

      <DocsSection id="limit" title={m.inspect_limit_title()}>
        <Text>{m.inspect_limit_text()}</Text>
      </DocsSection>
    </DocsPage>
  );
}
