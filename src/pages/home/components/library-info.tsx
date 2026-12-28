import { Button } from "@jasro/button.tsx";
import { Heading, Text } from "@jasro/typography.tsx";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Command } from "@/pages/home/components/command.tsx";
import { SectionHeading } from "@/pages/home/components/section-heading.tsx";
import { m } from "@/paraglide/messages.js";

/** Ответ команды в терминале. */
function Output({ lines }: { lines: string[] }) {
  return (
    <ul className="flex flex-col gap-2 px-1 font-mono text-sm text-muted-foreground">
      {lines.map((line) => (
        <li key={line} className="flex items-center gap-2">
          <CheckIcon className="size-3.5 shrink-0 text-foreground" />
          <span className="truncate">{line}</span>
        </li>
      ))}
    </ul>
  );
}

const steps: { title: () => string; text: () => string; visual: () => ReactNode }[] = [
  {
    title: m.how_init_title,
    text: m.how_init_text,
    visual: () => (
      <>
        <Command className="w-full bg-background">npx jasro-ui init</Command>
        <Output lines={["src/styles/jasro.css", "jasro.json"]} />
      </>
    ),
  },
  {
    title: m.how_add_title,
    text: m.how_add_text,
    visual: () => (
      <>
        <Command className="w-full bg-background">npx jasro-ui add button</Command>
        <Output lines={["src/components/ui/button.tsx"]} />
      </>
    ),
  },
  {
    title: m.how_edit_title,
    text: m.how_edit_text,
    visual: () => (
      <>
        <div className="overflow-hidden rounded-lg border bg-background py-1.5 font-mono text-sm leading-6">
          <p className="truncate px-3 text-muted-foreground line-through">
            rounded-(--jasro-radius)
          </p>
          <p className="truncate bg-foreground/10 px-3">rounded-full</p>
        </div>
        <div className="flex items-center gap-3">
          <Button>Button</Button>
          <ArrowRightIcon className="size-4 text-muted-foreground" />
          <Button className="rounded-full">Button</Button>
        </div>
      </>
    ),
  },
];

/** О библиотеке: в чём её идея и как с ней работать, по шагам. */
export function LibraryInfo() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionHeading title={m.about_title()} text={m.about_text()} />
      <ol className="mt-12 grid overflow-hidden rounded-2xl border max-md:divide-y md:grid-cols-3 md:divide-x">
        {steps.map(({ title, text, visual }, index) => (
          <li key={index} className="flex min-w-0 flex-col">
            <div className="flex min-h-44 flex-col gap-4 border-b bg-surface p-6 [font-variant-ligatures:none]">
              {visual()}
            </div>
            <div className="p-6">
              <Heading level={3} size={4}>
                <span className="mr-2 text-muted-foreground tabular-nums">{index + 1}</span>
                {title()}
              </Heading>
              <Text size="sm" muted className="mt-2">
                {text()}
              </Text>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
