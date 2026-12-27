import { Link, useLocation } from "@tanstack/react-router";

import { LanguageSwitcher } from "@/components/language-switcher.tsx";
import { Logo } from "@/components/logo.tsx";
import { ThemeToggle } from "@/components/theme-toggle.tsx";
import { PlatformSwitch } from "@/pages/docs/beta/platform-switch.tsx";
import { m } from "@/paraglide/messages.js";

const navItems = [
  {
    title: m.nav_docs,
    to: "/docs/installation",
    section: "/docs/installation",
  },
  {
    title: m.nav_components,
    to: "/docs/components/button",
    section: "/docs/components/",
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

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="flex h-16 items-stretch gap-4 px-4 sm:gap-8 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 rounded-md text-xl font-bold tracking-tight focus-visible:outline-2"
        >
          <Logo className="size-7 text-primary" />
          <span className="max-sm:sr-only">Jasro</span>
        </Link>

        <nav className="flex items-stretch gap-4 text-sm font-medium sm:gap-6">
          {navItems.map(({ title, to, section }) => (
            <Link
              key={to}
              to={to}
              data-current={pathname.startsWith(section)}
              className="flex items-center border-y-2 border-transparent text-muted-foreground outline-none hover:text-foreground focus-visible:text-primary data-[current=true]:border-b-primary data-[current=true]:text-foreground"
            >
              {title()}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          {/* Пока выбор платформы работает только на пробной странице */}
          {pathname.startsWith("/docs/components/beta") && (
            <PlatformSwitch className="mr-3 hidden lg:grid" />
          )}
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href="https://github.com"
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
