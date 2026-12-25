import { Link } from "@tanstack/react-router";

import { Command } from "@/pages/home/components/command.tsx";
import { ComponentList } from "@/pages/home/components/component-list.tsx";
import { ThemePlayground } from "@/pages/home/components/theme-playground.tsx";
import { m } from "@/paraglide/messages.js";

export function HomePage() {
  return (
    <main>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_35rem] lg:py-20">
          <div>
            <h1 className="text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl xl:text-6xl">
              {m.home_title()}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed">{m.home_description()}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/docs/installation"
                className="flex h-12 items-center rounded-lg bg-primary-foreground px-6 font-semibold text-primary outline-current hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {m.home_get_started()}
              </Link>
              <Command>npx jasro-ui init</Command>
            </div>
          </div>
          <ThemePlayground />
        </div>
      </section>
      <ComponentList />
    </main>
  );
}
