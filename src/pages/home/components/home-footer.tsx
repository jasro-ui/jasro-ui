import { Heading, Text } from "@jasro/typography.tsx";
import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo.tsx";
import { AccentText } from "@/pages/home/components/accent-text.tsx";
import { Command } from "@/pages/home/components/command.tsx";
import { m } from "@/paraglide/messages.js";

const linkClass = "rounded-sm hover:text-foreground focus-visible:outline-2";

/** Конец главной: приглашение начать и подвал со ссылками. */
export function HomeFooter() {
  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-col items-center px-4 py-28 text-center sm:px-6 sm:py-36">
        <Heading className="sm:text-4xl/11">
          <AccentText>{m.end_title()}</AccentText>
        </Heading>
        <Text size="lg" muted className="mt-4">
          {m.end_text()}
        </Text>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Link
            to="/docs/components/button"
            className="flex h-9 items-center rounded-(--jasro-radius) bg-primary px-3.5 pb-px text-sm font-medium text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {m.end_components()}
          </Link>
          <Command>npx jasro-ui init</Command>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-8 text-sm text-muted-foreground sm:px-6">
          <Logo className="size-6 text-foreground" />
          <Text size="sm" muted className="max-w-md flex-1 basis-64">
            {m.footer_license()}
          </Text>
          <nav className="flex flex-wrap gap-6 sm:ml-auto">
            <Link to="/docs/installation" className={linkClass}>
              {m.nav_docs()}
            </Link>
            <Link to="/docs/components/button" className={linkClass}>
              {m.nav_components()}
            </Link>
            <Link to="/blocks" className={linkClass}>
              {m.nav_blocks()}
            </Link>
            <Link to="/themes" className={linkClass}>
              {m.nav_themes()}
            </Link>
            <a
              href="https://www.npmjs.com/package/jasro-ui"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              npm
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
