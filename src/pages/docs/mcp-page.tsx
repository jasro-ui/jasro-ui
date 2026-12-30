import { Table } from "@jasro/table.tsx";
import { Tab, Tabs, TabsList, TabsPanel } from "@jasro/tabs.tsx";
import { Code, Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { m } from "@/paraglide/messages.js";

const config = (key: string) => `{
  "${key}": {
    "jasro": {
      "command": "npx",
      "args": ["-y", "jasro-ui@latest", "mcp"]
    }
  }
}`;

/** Куда вписать сервер в каждой программе. Без файла это команда для терминала. */
const clients = [
  { name: "Claude Code", code: "claude mcp add jasro -- npx -y jasro-ui@latest mcp" },
  { name: "Cursor", file: ".cursor/mcp.json", code: config("mcpServers") },
  { name: "VS Code", file: ".vscode/mcp.json", code: config("servers") },
  {
    name: "Codex",
    file: "~/.codex/config.toml",
    code: `[mcp_servers.jasro]
command = "npx"
args = ["-y", "jasro-ui@latest", "mcp"]`,
  },
];

const sections = [
  { id: "connect", title: m.mcp_connect_title },
  { id: "ask", title: m.mcp_ask_title },
  { id: "tools", title: m.mcp_tools_title },
];

const requests = [m.mcp_ask_login, m.mcp_ask_admin, m.mcp_ask_find, m.mcp_ask_replace];

const tools = [
  { name: "search", text: m.mcp_tool_search },
  { name: "get_code", text: m.mcp_tool_get_code },
  { name: "add", text: m.mcp_tool_add },
];

export function McpPage() {
  return (
    <DocsPage
      title="MCP"
      description={m.mcp_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: m.install_title(), to: "/docs/installation" }}
      next={{ title: "Accordion", to: "/docs/components/accordion" }}
    >
      <DocsSection id="connect" title={m.mcp_connect_title()}>
        <Text>{m.mcp_connect_text()}</Text>
        <Tabs defaultValue="Claude Code" className="w-full">
          <TabsList aria-label={m.mcp_connect_programs()} className="max-w-full overflow-x-auto">
            {clients.map(({ name }) => (
              <Tab key={name} value={name}>
                {name}
              </Tab>
            ))}
          </TabsList>
          {clients.map(({ name, file, code }) => (
            <TabsPanel key={name} value={name} className="grid grid-cols-1 gap-3">
              <Text size="sm" muted>
                {file ? (
                  <>
                    {m.mcp_connect_file()} <Code>{file}</Code>
                  </>
                ) : (
                  m.mcp_connect_terminal()
                )}
              </Text>
              <CodeBlock>{code}</CodeBlock>
            </TabsPanel>
          ))}
        </Tabs>
        <Text>{m.mcp_connect_restart()}</Text>
      </DocsSection>

      <DocsSection id="ask" title={m.mcp_ask_title()}>
        <Text>{m.mcp_ask_text()}</Text>
        <ul className="grid w-full grid-cols-1 gap-2">
          {requests.map((request) => (
            <li key={request()} className="rounded-2xl border px-4 py-3">
              <Text size="sm">{request()}</Text>
            </li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection id="tools" title={m.mcp_tools_title()}>
        <Table>
          <tbody>
            {tools.map(({ name, text }) => (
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
        <Text>{m.mcp_tools_text()}</Text>
      </DocsSection>
    </DocsPage>
  );
}
