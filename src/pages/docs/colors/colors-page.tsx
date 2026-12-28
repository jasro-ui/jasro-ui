import { Code, Text } from "@jasro/typography.tsx";
import { Link } from "@tanstack/react-router";
import { CheckIcon } from "lucide-react";

import { useCopy } from "@/hooks/use-copy.ts";
import { labelOn } from "@/lib/color.ts";
import { background, paletteColor, type ThemeName } from "@/pages/docs/colors/palette.ts";
import { CodeBlock, DocsSection } from "@/pages/docs/components/docs-content.tsx";
import { DocsPage } from "@/pages/docs/components/docs-page.tsx";
import { m } from "@/paraglide/messages.js";

const USAGE = `<div className="border border-line bg-surface text-fg">
  <p className="text-muted">Joined in May</p>
</div>`;

const CHANGE = `:root {
  --jasro-primary: #2563eb;
  --jasro-primary-fg: #ffffff;
}`;

const groups = [
  {
    id: "base",
    title: m.colors_base_title,
    colors: [
      { name: "bg", text: m.colors_bg },
      { name: "surface", text: m.colors_surface },
      { name: "fg", text: m.colors_fg },
      { name: "muted", text: m.colors_muted },
    ],
  },
  {
    id: "accent",
    title: m.colors_accent_title,
    colors: [
      { name: "primary", text: m.colors_primary },
      { name: "primary-fg", text: m.colors_primary_fg },
      { name: "danger", text: m.colors_danger },
      { name: "danger-fg", text: m.colors_danger_fg },
    ],
  },
  {
    id: "lines",
    title: m.colors_lines_title,
    colors: [
      { name: "line", text: m.colors_line },
      { name: "field", text: m.colors_field },
    ],
  },
  {
    id: "fills",
    title: m.colors_fills_title,
    text: m.colors_fills_text,
    colors: [
      { name: "faint", text: m.colors_faint },
      { name: "soft", text: m.colors_soft },
      { name: "strong", text: m.colors_strong },
    ],
  },
];

/** Все цвета темы, как они выглядят в светлом и тёмном варианте. */
export function ColorsPage() {
  const toc = [
    ...groups.map(({ id, title }) => ({ id, title: title() })),
    { id: "usage", title: m.component_usage() },
    { id: "change", title: m.colors_change_title() },
  ];

  return (
    <DocsPage
      title={m.colors_title()}
      description={m.colors_description()}
      toc={toc}
      prev={{ title: "Tooltip", to: "/docs/components/tooltip" }}
      next={{ title: "Typography", to: "/docs/components/typography" }}
    >
      {groups.map(({ id, title, text, colors }) => (
        <DocsSection key={id} id={id} title={title()}>
          {text && <Text>{text()}</Text>}
          <ul className="w-full divide-y rounded-2xl border">
            {colors.map((color) => (
              <ColorRow key={color.name} name={color.name} text={color.text()} />
            ))}
          </ul>
        </DocsSection>
      ))}

      <DocsSection id="usage" title={m.component_usage()}>
        <Text>{m.colors_usage_text()}</Text>
        <CodeBlock>{USAGE}</CodeBlock>
      </DocsSection>

      <DocsSection id="change" title={m.colors_change_title()}>
        <Text>{m.colors_change_text()}</Text>
        <CodeBlock>{CHANGE}</CodeBlock>
        <Text>
          {m.colors_change_dark()} <Code>data-theme="dark"</Code>.
        </Text>
        <Text>
          {m.colors_change_themes()}{" "}
          <Link
            to="/themes"
            className="rounded-sm font-medium underline underline-offset-4 focus-visible:outline-2"
          >
            {m.nav_themes()}
          </Link>
          .
        </Text>
      </DocsSection>
    </DocsPage>
  );
}

function ColorRow({ name, text }: { name: string; text: string }) {
  const { variable, value } = paletteColor(name);

  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 p-4">
      <div className="min-w-0 flex-1 basis-60">
        <div className="flex flex-wrap items-center gap-x-3">
          <Code className="text-sm">{name}</Code>
          {variable && (
            <Text as="span" size="xs" muted className="font-mono">
              {variable}
            </Text>
          )}
        </div>
        <Text size="sm" muted className="mt-1.5">
          {text}
        </Text>
      </div>
      <div className="flex gap-2 max-sm:w-full">
        <Swatch theme="light" title={m.colors_light()} value={value.light} />
        <Swatch theme="dark" title={m.colors_dark()} value={value.dark} />
      </div>
    </li>
  );
}

/** Образец на фоне своей темы. Нажатие копирует значение. */
function Swatch({ theme, title, value }: { theme: ThemeName; title: string; value: string }) {
  const { copied, copy } = useCopy();
  const isSolid = value.length === 7;

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={m.colors_copy({ theme: title, value })}
      style={{
        color: labelOn(isSolid ? value : background[theme]),
        background: `linear-gradient(${value}, ${value}), ${background[theme]}`,
      }}
      className="flex h-16 w-28 cursor-pointer flex-col items-start justify-between rounded-lg border px-2.5 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-offset-2 max-sm:flex-1"
    >
      <span className="flex w-full items-center justify-between">
        {title}
        {copied && <CheckIcon className="size-3.5" />}
      </span>
      <span className="font-mono">{value}</span>
    </button>
  );
}
