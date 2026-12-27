import type { ComponentType } from "react";

import { CodeBlock, DocsSection, InlineCode } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage, type PageLink } from "@/pages/docs/components/docs-page.tsx";
import { m } from "@/paraglide/messages.js";

export interface ComponentSection {
  id: string;
  title: () => string;
  /** Имя файла из папки examples без расширения. */
  example: string;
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
  note,
  usage,
  example: Example,
  demo,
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
  /** Важное замечание под примером использования. */
  note?: string;
  usage: string;
  example: ComponentType<{ name: string }>;
  demo: string;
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
      <Example name={demo} />

      <DocsSection id="installation" title={m.component_installation()}>
        <CodeBlock>{`npx jasro-ui add ${name.toLowerCase()}`}</CodeBlock>
      </DocsSection>

      <DocsSection id="usage" title={m.component_usage()}>
        <CodeBlock>{usage}</CodeBlock>
        {note && <p>{note}</p>}
      </DocsSection>

      <DocsSection id="examples" title={m.component_examples()}>
        {sections.map(({ id, title, text, example }) => (
          <DocsSection key={id} id={id} title={title()} level={3}>
            {text && <p>{text()}</p>}
            <Example name={example} />
          </DocsSection>
        ))}
      </DocsSection>

      <DocsSection id="api-reference" title={m.component_api()}>
        {element && (
          <p>
            <InlineCode>{name}</InlineCode> {m.component_api_text({ element: `<${element}>` })}
          </p>
        )}
        {baseUi && (
          <p>
            {m.component_base_ui()}{" "}
            <a
              href={`https://base-ui.com/react/components/${baseUi}`}
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              {m.component_base_ui_link()}
            </a>
          </p>
        )}
        {parts && (
          <dl className="w-full divide-y rounded-2xl border text-sm">
            {parts.map((part) => (
              <div key={part.name} className="grid gap-x-4 gap-y-1 p-3 sm:grid-cols-[13rem_1fr]">
                <dt>
                  <InlineCode>{part.name}</InlineCode>
                </dt>
                <dd className="leading-6">{part.text()}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="w-full overflow-x-auto rounded-2xl border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th className="p-3 font-semibold">{m.component_api_prop()}</th>
                <th className="p-3 font-semibold">{m.component_api_description()}</th>
                <th className="p-3 font-semibold sm:whitespace-nowrap">
                  {m.component_api_default()}
                </th>
              </tr>
            </thead>
            <tbody>
              {[...props, classNameProp].map((prop) => (
                <tr key={prop.name} className="border-t align-top">
                  <td className="p-3 whitespace-nowrap">
                    <InlineCode>{prop.name}</InlineCode>
                  </td>
                  <td className="p-3">
                    <p className="leading-6">{prop.text()}</p>
                    <p className="mt-1 font-mono text-xs leading-5 text-muted-foreground">
                      {prop.type}
                    </p>
                  </td>
                  <td className="p-3 font-mono text-xs leading-6">{prop.value ?? "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocsSection>
    </DocsPage>
  );
}
