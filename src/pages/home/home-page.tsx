import { Link } from "@tanstack/react-router";

import { Command } from "@/pages/home/components/command.tsx";
import { ComponentList } from "@/pages/home/components/component-list.tsx";
import { m } from "@/paraglide/messages.js";

export function HomePage() {
  return (
    <main>
      <section className="mx-auto flex max-w-4xl flex-col items-center px-4 pt-24 pb-20 text-center sm:px-6 sm:pt-36 sm:pb-32">
        <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
          {m.home_title()}
        </h1>
        <p className="mt-6 text-lg text-balance text-muted-foreground">{m.home_description()}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/docs/installation"
            className="flex h-12 items-center rounded-lg bg-primary px-6 font-medium text-primary-foreground hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {m.home_get_started()}
          </Link>
          <Command>npx jasro-ui init</Command>
        </div>
      </section>
      <ComponentList />
    </main>
  );
}
