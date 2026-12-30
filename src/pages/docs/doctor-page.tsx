import { Table } from "@jasro/table.tsx";
import { Code, Text } from "@jasro/typography.tsx";

import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { PackageCommand } from "@/pages/docs/platform/package-command.tsx";
import { m } from "@/paraglide/messages.js";

/** Настоящий пример: BEFORE и AFTER — файл до и после `doctor --fix`, REPORT — что команда о нём пишет. */
const BEFORE = `<div className="bg-white dark:bg-gray-900 border-gray-200 p-[13px]">
  <p className="text-gray-500">Free delivery</p>
  <img src="/box.png" />
</div>`;

const REPORT = `src/delivery.tsx
-    3  color          bg-white is not a color of the theme → bg-bg
-    3  color          dark:bg-gray-900 is not needed, bg-bg changes with the theme
-    3  color          border-gray-200 is not a color of the theme → border-line
-    3  spacing        p-[13px] is outside of the spacing scale → p-3.5 (14px)
-    4  color          text-gray-500 is not a color of the theme → text-muted
-    5  accessibility  <img> without alt: say what is in the picture, or alt="" if it only decorates`;

const AFTER = `<div className="bg-bg border-line p-3.5">
  <p className="text-muted">Free delivery</p>
  <img src="/box.png" />
</div>`;

const IGNORE = `{/* jasro-ignore */}
<span className="bg-green-500" />`;

const sections = [
  { id: "check", title: m.doctor_check_title },
  { id: "fix", title: m.doctor_fix_title },
  { id: "rules", title: m.doctor_rules_title },
  { id: "ignore", title: m.doctor_ignore_title },
  { id: "ci", title: m.doctor_ci_title },
];

const rules = [
  { name: "color", text: m.doctor_rule_color },
  { name: "spacing", text: m.doctor_rule_spacing },
  { name: "contrast", text: m.doctor_rule_contrast },
  { name: "accessibility", text: m.doctor_rule_accessibility },
];

export function DoctorPage() {
  return (
    <DocsPage
      title="Doctor"
      description={m.doctor_description()}
      toc={sections.map(({ id, title }) => ({ id, title: title() }))}
      prev={{ title: "Update", to: "/docs/update" }}
      next={{ title: "Architect", to: "/docs/architect" }}
    >
      <DocsSection id="check" title={m.doctor_check_title()}>
        <Text>{m.doctor_check_text()}</Text>
        <PackageCommand>doctor</PackageCommand>
        <Text>{m.doctor_check_example()}</Text>
        <CodeBlock>{BEFORE}</CodeBlock>
        <Text>{m.doctor_check_report()}</Text>
        <CodeBlock isOutput>{REPORT}</CodeBlock>
        <Text>{m.doctor_check_path()}</Text>
        <PackageCommand>doctor src/pages</PackageCommand>
      </DocsSection>

      <DocsSection id="fix" title={m.doctor_fix_title()}>
        <Text>{m.doctor_fix_text()}</Text>
        <PackageCommand>doctor --fix</PackageCommand>
        <Text>{m.doctor_fix_result()}</Text>
        <CodeBlock>{AFTER}</CodeBlock>
        <Text>{m.doctor_fix_left()}</Text>
      </DocsSection>

      <DocsSection id="rules" title={m.doctor_rules_title()}>
        <Table>
          <tbody>
            {rules.map(({ name, text }) => (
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
        <Text>{m.doctor_rules_limit()}</Text>
      </DocsSection>

      <DocsSection id="ignore" title={m.doctor_ignore_title()}>
        <Text>{m.doctor_ignore_text()}</Text>
        <CodeBlock>{IGNORE}</CodeBlock>
        <Text>
          {m.doctor_ignore_file()} <Code>jasro-ignore-file</Code>
        </Text>
      </DocsSection>

      <DocsSection id="ci" title={m.doctor_ci_title()}>
        <Text>{m.doctor_ci_text()}</Text>
      </DocsSection>
    </DocsPage>
  );
}
