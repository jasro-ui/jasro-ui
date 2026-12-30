import { Code, Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { m } from "@/paraglide/messages.js";

const REPORT = `Jasro 0.5.0:
  src/components/ui/button.tsx: updated, your changes are kept
  src/components/ui/blocks/product-card.tsx: updated
  src/components/ui/rating.tsx: new, the others need it`;

const CONFLICT = `<<<<<<< yours
  md: "h-10 px-5 text-sm",
=======
  md: "h-8 px-3 text-sm",
>>>>>>> jasro 0.5.0`;

const sections = [
  { id: "run", title: m.update_run_title },
  { id: "changes", title: m.update_changes_title },
  { id: "conflicts", title: m.update_conflicts_title },
];

export function UpdatePage() {
  return (
    <DocsPage
      title="Update"
      description={m.update_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: m.install_title(), to: "/docs/installation" }}
      next={{ title: "Doctor", to: "/docs/doctor" }}
    >
      <DocsSection id="run" title={m.update_run_title()}>
        <Text>{m.update_run_text()}</Text>
        <PackageCommand>update</PackageCommand>
        <Text>{m.update_run_list()}</Text>
        <CodeBlock isOutput>{REPORT}</CodeBlock>
        <Text>{m.update_run_one()}</Text>
        <PackageCommand>update button</PackageCommand>
        <Text>
          {m.update_run_yes()} <Code>--yes</Code>
        </Text>
      </DocsSection>

      <DocsSection id="changes" title={m.update_changes_title()}>
        <Text>{m.update_changes_text()}</Text>
        <Text>
          {m.update_changes_versions()} <Code>jasro.json</Code>
        </Text>
      </DocsSection>

      <DocsSection id="conflicts" title={m.update_conflicts_title()}>
        <Text>{m.update_conflicts_text()}</Text>
        <CodeBlock isOutput>{CONFLICT}</CodeBlock>
        <Text>{m.update_conflicts_next()}</Text>
      </DocsSection>
    </DocsPage>
  );
}
