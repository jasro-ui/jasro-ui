import { Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { m } from "@/paraglide/messages.js";

const REPORT = `Look different now:
  login-01 (phone)                 2.4% of the picture
  button                           1.1% of the picture
  button (dark)                    0.9% of the picture

✖ 3 pictures changed, 43 the same. Compare them: .jasro/snap/report.html`;

const sections = [
  { id: "first", title: m.snap_first_title },
  { id: "compare", title: m.snap_compare_title },
  { id: "choose", title: m.snap_choose_title },
  { id: "limit", title: m.snap_limit_title },
];

export function SnapPage() {
  return (
    <DocsPage
      title="Snap"
      description={m.snap_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: "Preview", to: "/docs/preview" }}
      next={{ title: "MCP", to: "/docs/mcp" }}
    >
      <DocsSection id="first" title={m.snap_first_title()}>
        <Text>{m.snap_first_text()}</Text>
        <PackageCommand>snap</PackageCommand>
        <Text>{m.snap_first_browser()}</Text>
      </DocsSection>

      <DocsSection id="compare" title={m.snap_compare_title()}>
        <Text>{m.snap_compare_text()}</Text>
        <CodeBlock isOutput>{REPORT}</CodeBlock>
        <Text>{m.snap_compare_report()}</Text>
        <PackageCommand>snap --update</PackageCommand>
      </DocsSection>

      <DocsSection id="choose" title={m.snap_choose_title()}>
        <Text>{m.snap_choose_text()}</Text>
        <PackageCommand>snap button login-01 /about</PackageCommand>
        <Text>{m.snap_choose_example()}</Text>
      </DocsSection>

      <DocsSection id="limit" title={m.snap_limit_title()}>
        <Text>{m.snap_limit_text()}</Text>
      </DocsSection>
    </DocsPage>
  );
}
