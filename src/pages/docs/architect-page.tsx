import { Code, Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { m } from "@/paraglide/messages.js";

const REPORT = `What can be better:

  1. Make HomePageCard from the same markup in 3 places (8 lines each)
     props: icon, title, text, href
     src/pages/home/HomePage.tsx → src/pages/home/components/HomePageCard.tsx
  2. Take Hero out of HomePage (41 lines of 181)
     src/pages/home/HomePage.tsx → src/pages/home/components/Hero.tsx
  3. Take the logic of HomePage out to useHomePage (15 lines)
     src/pages/home/HomePage.tsx → src/pages/home/hooks/useHomePage.ts`;

const rules = [
  m.architect_rule_sections,
  m.architect_rule_repeats,
  m.architect_rule_hooks,
  m.architect_rule_files,
  m.architect_rule_folders,
];

const sections = [
  { id: "plan", title: m.architect_plan_title },
  { id: "choose", title: m.architect_choose_title },
  { id: "rules", title: m.architect_rules_title },
  { id: "limit", title: m.architect_limit_title },
];

export function ArchitectPage() {
  return (
    <DocsPage
      title="Architect"
      description={m.architect_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: "Doctor", to: "/docs/doctor" }}
      next={{ title: "Inspect", to: "/docs/inspect" }}
    >
      <DocsSection id="plan" title={m.architect_plan_title()}>
        <Text>{m.architect_plan_text()}</Text>
        <PackageCommand>architect</PackageCommand>
        <CodeBlock isOutput>{REPORT}</CodeBlock>
        <Text>{m.architect_plan_path()}</Text>
        <PackageCommand>architect src/pages</PackageCommand>
      </DocsSection>

      <DocsSection id="choose" title={m.architect_choose_title()}>
        <Text>{m.architect_choose_text()}</Text>
        <PackageCommand>architect --apply 1,3</PackageCommand>
        <Text>{m.architect_choose_after()}</Text>
      </DocsSection>

      <DocsSection id="rules" title={m.architect_rules_title()}>
        <ul className="grid w-full grid-cols-1 gap-2">
          {rules.map((rule) => (
            <li key={rule()} className="rounded-2xl border px-4 py-3">
              <Text size="sm">{rule()}</Text>
            </li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection id="limit" title={m.architect_limit_title()}>
        <Text>
          {m.architect_limit_text()} <Code>oxc-parser</Code>
        </Text>
      </DocsSection>
    </DocsPage>
  );
}
