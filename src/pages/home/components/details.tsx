import { Badge } from "@jasro/badge.tsx";
import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";
import { Kbd } from "@jasro/kbd.tsx";
import { Heading, Text } from "@jasro/typography.tsx";
import type { CSSProperties, ReactNode } from "react";

import { SectionHeading } from "@/pages/home/components/section-heading.tsx";
import { m } from "@/paraglide/messages.js";

/** Цвета обеих тем из packages/ui/src/theme.ts: плитка показывает их рядом при любой теме сайта. */
const themes = {
  light: {
    "--jasro-bg": "#ffffff",
    "--jasro-fg": "#111111",
    "--jasro-muted": "#666666",
    "--jasro-surface": "#fafafa",
    "--jasro-line": "#e2e2e2",
    "--jasro-primary": "#111111",
    "--jasro-primary-fg": "#ffffff",
  },
  dark: {
    "--jasro-bg": "#0c0c0c",
    "--jasro-fg": "#f2f2f2",
    "--jasro-muted": "#a0a0a0",
    "--jasro-surface": "#131313",
    "--jasro-line": "#333333",
    "--jasro-primary": "#f2f2f2",
    "--jasro-primary-fg": "#111111",
  },
};

const sizes = [
  { size: "xs", height: 24 },
  { size: "sm", height: 28 },
  { size: "md", height: 32 },
  { size: "lg", height: 36 },
  { size: "xl", height: 44 },
] as const;

function Tile({
  title,
  text,
  className,
  children,
}: {
  title: string;
  text: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <li className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border ${className}`}>
      <div className="flex min-h-64 flex-1 border-b bg-surface">{children}</div>
      <div className="p-6">
        <Heading level={3} size={4}>
          {title}
        </Heading>
        <Text size="sm" muted className="mt-2 max-w-lg">
          {text}
        </Text>
      </div>
    </li>
  );
}

/** Подробности о компонентах, показанные на самих компонентах. */
export function Details() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading title={m.details_title()} text={m.details_text()} />
      <ul className="mt-12 grid gap-4 lg:grid-cols-12">
        <Tile
          title={m.details_states_title()}
          text={m.details_states_text()}
          className="lg:col-span-5"
        >
          <div className="m-auto flex w-full max-w-xs flex-col gap-5 p-6 text-sm">
            <label className="flex flex-col gap-2 font-medium">
              {m.details_states_mail()}
              <Input
                type="email"
                defaultValue="aziza@"
                aria-invalid
                aria-describedby="mail-error"
              />
              <span id="mail-error" className="font-normal text-danger">
                {m.details_states_error()}
              </span>
            </label>
            <label className="flex flex-col gap-2 font-medium">
              {m.details_states_locked()}
              <Input defaultValue="aziza" disabled />
            </label>
          </div>
        </Tile>

        <Tile
          title={m.details_themes_title()}
          text={m.details_themes_text()}
          className="lg:col-span-7"
        >
          <div className="grid w-full sm:grid-cols-2">
            {Object.entries(themes).map(([name, colors]) => (
              <div
                key={name}
                style={colors as CSSProperties}
                className="flex items-center justify-center bg-background p-6 text-foreground"
              >
                <Card className="w-full max-w-60">
                  <Badge variant="soft">{name}</Badge>
                  <Text className="mt-4 font-medium">{m.details_themes_card()}</Text>
                  <Text size="sm" muted className="mt-1">
                    {m.details_themes_note()}
                  </Text>
                  <div className="mt-5 flex gap-2">
                    <Button size="sm">{m.details_themes_action()}</Button>
                    <Button size="sm" variant="ghost">
                      {m.details_themes_later()}
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          title={m.details_sizes_title()}
          text={m.details_sizes_text()}
          className="lg:col-span-7"
        >
          <div className="m-auto flex flex-wrap items-end justify-center gap-x-5 gap-y-6 p-6">
            {sizes.map(({ size, height }) => (
              <div key={size} className="flex flex-col items-center gap-3">
                <Button size={size}>Button</Button>
                <span className="font-mono text-xs text-muted-foreground">
                  {size}, {height}px
                </span>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          title={m.details_keyboard_title()}
          text={m.details_keyboard_text()}
          className="lg:col-span-5"
        >
          <div className="m-auto flex flex-wrap items-center justify-center gap-6 p-6">
            <Kbd className="h-8 px-3 text-sm">Tab</Kbd>
            <div className="flex gap-3">
              <Button className="outline-2 outline-offset-2 outline-primary">
                {m.details_keyboard_save()}
              </Button>
              <Button variant="soft">{m.details_keyboard_cancel()}</Button>
            </div>
          </div>
        </Tile>
      </ul>
    </section>
  );
}
