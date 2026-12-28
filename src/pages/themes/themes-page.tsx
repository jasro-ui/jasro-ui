import { Code, Heading, Text } from "@jasro/typography.tsx";

import { CodeBlock } from "@/pages/docs/components/docs-content.tsx";
import { toFile, toSiteCss } from "@/pages/themes/build-theme.ts";
import { ThemeControls } from "@/pages/themes/theme-controls.tsx";
import { ThemeExamples } from "@/pages/themes/theme-examples.tsx";
import { useChoice } from "@/pages/themes/use-choice.ts";
import { m } from "@/paraglide/messages.js";

/** Конструктор темы. Пока страница открыта, выбранная тема действует на весь сайт. */
export function ThemesPage() {
  const [choice, change] = useChoice();

  return (
    <main className="mx-auto w-full max-w-[90rem] px-4 pt-12 pb-24 sm:px-6">
      {/* Меню и окна открываются в конце body, поэтому меняем тему всей страницы, а не её части */}
      <style>{toSiteCss(choice)}</style>

      <Heading level={1}>{m.themes_title()}</Heading>
      <Text muted className="mt-2 max-w-2xl">
        {m.themes_description()}
      </Text>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ThemeControls choice={choice} onChange={change} />
        </div>
        <section aria-label={m.themes_examples()} className="min-w-0">
          <ThemeExamples />
        </section>
      </div>

      <section className="mt-24 flex flex-col items-start gap-4">
        <Heading>{m.themes_file_title()}</Heading>
        <Text>
          {m.themes_file_text()} <Code>src/styles/jasro.css</Code>.
        </Text>
        <CodeBlock>{toFile(choice)}</CodeBlock>
      </section>
    </main>
  );
}
