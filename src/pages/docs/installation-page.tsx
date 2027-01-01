import { Code, Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import type { TocItem } from "@/pages/docs/components/docs-toc.tsx";
import {
  FrameworkCard,
  FrameworkCode,
  FrameworkMissing,
} from "@/pages/docs/platform/framework-code.tsx";
import { platformOf } from "@/pages/docs/platform/frameworks.ts";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { useFramework } from "@/pages/docs/platform/use-framework.ts";
import { m } from "@/paraglide/messages.js";

const USAGE = `import { Button } from "./components/ui/button";

export default function App() {
  return <Button variant="outline">Save</Button>;
}`;

const sections = [
  { id: "init", title: m.install_init_title },
  { id: "add-component", title: m.install_add_title },
  { id: "usage", title: m.install_usage_title },
  { id: "blocks-folder", title: m.install_blocks_title },
  { id: "usage-data", title: m.install_data_title },
];

export function InstallationPage() {
  const [framework] = useFramework();
  const platform = platformOf(framework);
  const isWeb = platform.id === "web";
  // Для других платформ есть только первый раздел с пояснением
  const tocItems: TocItem[] = (isWeb ? sections : sections.slice(0, 1)).map(({ id, title }) => ({
    id,
    title: title(),
  }));

  return (
    <DocsPage
      title={m.install_title()}
      description={m.install_description()}
      toc={tocItems}
      next={{ title: "Update", to: "/docs/update" }}
    >
      {isWeb ? (
        <WebSteps isReact={framework === "React"} />
      ) : (
        <DocsSection id="init" title={m.install_init_title()}>
          <FrameworkCard title={platform.title()}>
            <FrameworkMissing
              text={m.install_missing({ name: framework })}
              action={m.install_show_react()}
            />
          </FrameworkCard>
        </DocsSection>
      )}
    </DocsPage>
  );
}

/** Шаги установки для веба: команды одни для всех фреймворков. */
function WebSteps({ isReact }: { isReact: boolean }) {
  return (
    <>
      <Text size="sm" className="border-l-4 border-primary bg-accent px-4 py-3">
        <strong className="font-semibold">{m.install_tip_label()}</strong> {m.install_tip_text()}
      </Text>

      <DocsSection id="init" title={m.install_init_title()}>
        <Text>{m.install_init_text()}</Text>
        <PackageCommand>init</PackageCommand>
        {!isReact && <Text>{m.install_react_only()}</Text>}
        <Text>
          {m.install_init_result_before()} <Code>jasro.json</Code> {m.install_init_result_middle()}{" "}
          <Code>jasro.css</Code> {m.install_init_result_after()}
        </Text>
      </DocsSection>

      <DocsSection id="add-component" title={m.install_add_title()}>
        <Text>{m.install_add_text()}</Text>
        <PackageCommand>add button</PackageCommand>
        <Text>{m.install_add_list()}</Text>
        <PackageCommand>add</PackageCommand>
      </DocsSection>

      <DocsSection id="usage" title={m.install_usage_title()}>
        <Text>{m.install_usage_text()}</Text>
        <FrameworkCard title={m.code_tab()}>
          <FrameworkCode code={{ React: USAGE }} />
        </FrameworkCard>
      </DocsSection>

      <DocsSection id="blocks-folder" title={m.install_blocks_title()}>
        <Text>{m.install_blocks_text()}</Text>
        <CodeBlock>{`"blocks": "src/blocks"`}</CodeBlock>
        <Text>{m.install_blocks_after()}</Text>
      </DocsSection>

      <DocsSection id="usage-data" title={m.install_data_title()}>
        <Text>{m.install_data_text()}</Text>
        <Text>{m.install_data_off()}</Text>
        <CodeBlock>{`"usage": false`}</CodeBlock>
        <Text>
          {m.install_data_env()} <Code>DO_NOT_TRACK=1</Code>
        </Text>
      </DocsSection>
    </>
  );
}
