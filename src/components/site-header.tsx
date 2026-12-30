import { Link, useLocation } from "@tanstack/react-router";

import { LanguageSwitcher } from "@/components/language-switcher.tsx";
import { Logo } from "@/components/logo.tsx";
import { Search } from "@/components/search.tsx";
import { ThemeToggle } from "@/components/theme-toggle.tsx";
import { PlatformSwitch } from "@/pages/docs/platform/platform-switch.tsx";
import { m } from "@/paraglide/messages.js";

const navItems = [
  {
    title: m.nav_docs,
    /** На телефоне три раздела помещаются только с коротким названием. */
    shortTitle: m.nav_docs_short,
    to: "/docs/installation",
    sections: [
      "/docs/installation",
      "/docs/update",
      "/docs/doctor",
      "/docs/architect",
      "/docs/inspect",
      "/docs/preview",
      "/docs/snap",
      "/docs/mcp",
      "/docs/colors",
      "/docs/components/typography",
    ],
  },
  {
    title: m.nav_components,
    shortTitle: m.nav_components,
    to: "/docs/components/button",
    sections: ["/docs/components/"],
  },
  {
    title: m.nav_blocks,
    shortTitle: m.nav_blocks,
    to: "/blocks",
    sections: ["/blocks"],
  },
  {
    title: m.nav_themes,
    shortTitle: m.nav_themes,
    to: "/themes",
    sections: ["/themes"],
    /** Четвёртый раздел на телефон не помещается: там он в поиске и внизу главной. */
    wide: true,
  },
] as const;

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.2.9 2.3v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = useLocation({ select: (location) => location.pathname });

  // Typography лежит среди компонентов, но относится к основам, поэтому берём первое совпадение
  const current = navItems.find(({ sections }) =>
    sections.some((section) => pathname.startsWith(section)),
  );

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="flex flex-wrap items-center gap-x-3 px-4 sm:gap-x-8 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-md text-xl font-bold tracking-tight focus-visible:outline-2"
        >
          <Logo className="size-7 text-primary" />
          <span className="max-sm:sr-only">Jasro</span>
        </Link>

        <nav className="mr-auto flex h-16 items-center gap-3 text-xs font-medium sm:gap-1 sm:text-sm">
          {navItems.map(({ title, shortTitle, to, ...item }) => (
            <Link
              key={to}
              to={to}
              data-current={to === current?.to}
              data-wide={"wide" in item}
              className="flex h-8 items-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 data-[current=true]:text-foreground max-md:data-[wide=true]:hidden sm:px-3 sm:data-[current=true]:bg-accent"
            >
              <span className="sm:hidden">{shortTitle()}</span>
              <span className="max-sm:hidden">{title()}</span>
            </Link>
          ))}
        </nav>

        {/* На узком экране занимает вторую строку шапки */}
        {/^\/(docs\/|blocks)/.test(pathname) && (
          <PlatformSwitch className="max-lg:order-last max-lg:w-full max-lg:pb-2.5" />
        )}

        <div className="flex items-center max-sm:-mr-2 sm:gap-1">
          <Search />
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="https://github.com/jasro-ui/jasro-ui"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="icon-button hidden sm:grid"
          >
            <GithubIcon />
          </a>
        </div>
      </div>
    </header>
  );
}
