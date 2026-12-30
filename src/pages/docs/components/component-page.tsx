import { Table } from "@jasro/table.tsx";
import { Code, Text } from "@jasro/typography.tsx";
import type { ComponentType } from "react";

import type { PageLink } from "@/components/page-nav.tsx";
import { DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { FrameworkCard, FrameworkCode } from "@/pages/docs/platform/framework-code.tsx";
import { InstallCommand } from "@/pages/docs/platform/install-command.tsx";
import { m } from "@/paraglide/messages.js";

export interface ComponentSection {
  id: string;
  title: () => string;
  /** Имя файла из папки examples без расширения. */
  example: string;
  /** Тот же пример с анимацией: его включает переключатель в карточке. */
  animated?: string;
  text?: () => string;
}

export interface ComponentProp {
  name: string;
  type: string;
  /** Значение по умолчанию, если оно есть. */
  value?: string;
  text: () => string;
}

export interface ComponentPart {
  name: string;
  text: () => string;
}

/** Есть у каждого компонента. */
const classNameProp: ComponentProp = {
  name: "className",
  type: "string",
  text: m.prop_class_name,
};

/** Каркас страницы компонента: превью, установка, использование, примеры и свойства. */
export function ComponentPage({
  name,
  description,
  element,
  parts,
  baseUi,
  // Компоненты на Base UI без скриптов не работают, поэтому HTML для них не показываем
  hasHtml = !baseUi,
  note,
  usage,
  example: Example,
  demo,
  demoStill,
  onDemoAnimationChange,
  previewClassName,
  sections,
  props = [],
  prev,
  next,
}: {
  name: string;
  description: string;
  /** HTML-элемент, свойства которого принимает компонент. */
  element?: string;
  /** Из чего состоит компонент, если частей несколько. */
  parts?: ComponentPart[];
  /** Имя страницы в документации Base UI, если компонент собран на нём. */
  baseUi?: string;
  /** Показывать ли готовый HTML примеров. */
  hasHtml?: boolean;
  /** Важное замечание под примером использования. */
  note?: string;
  usage: string;
  example: ComponentType<{
    name: string;
    animated?: string;
    onAnimationChange?: (animated: boolean) => void;
    hasHtml?: boolean;
    previewClassName?: string;
  }>;
  demo: string;
  /** Тот же пример без анимации: в карточке появится переключатель. */
  demoStill?: string;
  onDemoAnimationChange?: (animated: boolean) => void;
  /** Отступы вокруг примеров. Компоненту размером со страницу они не нужны. */
  previewClassName?: string;
  sections: ComponentSection[];
  props?: ComponentProp[];
  prev?: PageLink;
  next?: PageLink;
}) {
  const toc = [
    { id: "installation", title: m.component_installation() },
    { id: "usage", title: m.component_usage() },
    { id: "examples", title: m.component_examples() },
    ...sections.map(({ id, title }) => ({ id, title: title() })),
    { id: "api-reference", title: m.component_api() },
  ];

  return (
    <DocsPage title={name} description={description} toc={toc} prev={prev} next={next}>
      <Example
        name={demoStill ?? demo}
        animated={demoStill && demo}
        onAnimationChange={onDemoAnimationChange}
        hasHtml={hasHtml}
        previewClassName={previewClassName}
      />

      <DocsSection id="installation" title={m.component_installation()}>
        <InstallCommand name={name.toLowerCase().replaceAll(" ", "-")} />
      </DocsSection>

      <DocsSection id="usage" title={m.component_usage()}>
        <FrameworkCard title={m.code_tab()}>
          <FrameworkCode code={{ React: usage }} />
        </FrameworkCard>
        {note && <Text>{note}</Text>}
      </DocsSection>

      <DocsSection id="examples" title={m.component_examples()}>
        {sections.map(({ id, title, text, example, animated }) => (
          <DocsSection key={id} id={id} title={title()} level={3}>
            {text && <Text>{text()}</Text>}
            <Example
              name={example}
              animated={animated}
              hasHtml={hasHtml}
              previewClassName={previewClassName}
            />
          </DocsSection>
        ))}
      </DocsSection>

      <DocsSection id="api-reference" title={m.component_api()}>
        {element && (
          <Text>
            <Code>{name.replaceAll(" ", "")}</Code>{" "}
            {m.component_api_text({ element: `<${element}>` })}
          </Text>
        )}
        {baseUi && (
          <Text>
            {m.component_base_ui()}{" "}
            <a
              href={`https://base-ui.com/react/components/${baseUi}`}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              {m.component_base_ui_link()}
            </a>
          </Text>
        )}
        {parts && (
          <dl className="w-full divide-y rounded-2xl border text-sm">
            {parts.map((part) => (
              <div key={part.name} className="grid gap-x-4 gap-y-1 p-3 sm:grid-cols-[13rem_1fr]">
                <dt>
                  <Code>{part.name}</Code>
                </dt>
                <dd className="leading-6">{part.text()}</dd>
              </div>
            ))}
          </dl>
        )}
        <Table>
          <thead>
            <tr>
              <th>{m.component_api_prop()}</th>
              <th>{m.component_api_description()}</th>
              <th className="max-sm:whitespace-normal">{m.component_api_default()}</th>
            </tr>
          </thead>
          <tbody>
            {[...props, classNameProp].map((prop) => (
              <tr key={`${prop.name} ${prop.type}`} className="align-top">
                <td className="whitespace-nowrap">
                  <Code>{prop.name}</Code>
                </td>
                <td>
                  <Text size="sm">{prop.text()}</Text>
                  <Text size="xs" muted className="mt-1 font-mono">
                    {prop.type}
                  </Text>
                </td>
                <td className="font-mono text-xs leading-6">{prop.value ?? "–"}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </DocsSection>
    </DocsPage>
  );
}
