import { ChevronDownIcon, SearchIcon, XIcon } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";

import {
  type Framework,
  isReady,
  matches,
  platformOf,
  platforms,
} from "@/pages/docs/beta/frameworks.ts";
import { PlatformSwitch } from "@/pages/docs/beta/platform-switch.tsx";
import { useFramework } from "@/pages/docs/beta/use-framework.ts";
import { m } from "@/paraglide/messages.js";

const DIALOG_ID = "framework-dialog";

/** Кнопка с текущим языком. Все такие кнопки на странице открывают одно окно выбора. */
export function FrameworkButton({ className }: { className: string }) {
  const [framework] = useFramework();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={m.beta_picker_change({ name: framework })}
      onClick={() => document.querySelector<HTMLDialogElement>(`#${DIALOG_ID}`)?.showModal()}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 ${className}`}
    >
      {framework}
      <ChevronDownIcon className="size-3.5 text-muted-foreground" />
    </button>
  );
}

/** Окно выбора языка для текущей платформы. Поиск находит и языки с других платформ. */
export function FrameworkDialog() {
  const [framework, setFramework] = useFramework();
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const current = platformOf(framework);
  const search = query.trim();
  const find = (names: readonly Framework[]) => names.filter((name) => matches(name, search));
  const groups = [
    { title: current.title(), names: find(current.frameworks) },
    {
      title: m.beta_search_elsewhere(),
      names: search
        ? platforms.filter((platform) => platform !== current).flatMap((p) => find(p.frameworks))
        : [],
    },
  ].filter((group) => group.names.length > 0);
  const first = groups[0]?.names[0];

  function choose(name: Framework) {
    setFramework(name);
    dialogRef.current?.close();
  }

  /** Стрелки вниз и вверх ходят по списку, из поиска тоже. */
  function moveFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>("input, [data-option]")];
    const index = items.indexOf(document.activeElement as HTMLElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    items[(index + step + items.length) % items.length]?.focus();
  }

  return (
    <dialog
      ref={dialogRef}
      id={DIALOG_ID}
      aria-label={m.beta_picker_label()}
      onClose={() => setQuery("")}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      onKeyDown={moveFocus}
      className="mx-auto mt-[12svh] mb-auto max-h-[76svh] w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-2xl border bg-background text-foreground backdrop:bg-black/50 open:flex open:flex-col"
    >
      <form
        className="flex shrink-0 items-center gap-3 border-b pr-2 pl-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (first) choose(first);
        }}
      >
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={m.beta_search()}
          aria-label={m.beta_picker_label()}
          autoComplete="off"
          className="h-13 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          aria-label={m.beta_close()}
          onClick={() => dialogRef.current?.close()}
          className="icon-button"
        >
          <XIcon />
        </button>
      </form>

      <div className="flex min-h-0 flex-col gap-5 overflow-y-auto overscroll-contain p-2 pt-4 sm:min-h-96">
        {groups.map(({ title, names }) => (
          <section key={title}>
            <h3 className="px-3 pb-2 text-xs font-medium text-muted-foreground">{title}</h3>
            <ul>
              {names.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    data-option
                    aria-pressed={name === framework}
                    onClick={() => choose(name)}
                    className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 text-left text-sm font-medium outline-none hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 aria-pressed:bg-primary aria-pressed:text-primary-foreground ${query && name === first ? "bg-accent" : ""}`}
                  >
                    {name}
                    {isReady(name) && (
                      <span className="text-xs font-normal opacity-60">{m.beta_ready()}</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length === 0 && (
          <p className="px-3 py-8 text-center text-sm text-muted-foreground">
            {m.beta_search_empty()}
          </p>
        )}
      </div>
    </dialog>
  );
}

/** Выбор языка для всей страницы и пояснение, готов ли код для этого языка. */
export function PlatformPicker() {
  const [framework] = useFramework();

  return (
    <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2">
      <PlatformSwitch className="grid w-full lg:hidden" />
      <FrameworkButton className="h-10 border px-3.5 text-sm hover:bg-accent" />
      <p role="status" className="flex-1 basis-72 text-sm leading-6 text-muted-foreground">
        {isReady(framework) ? m.beta_note_ready() : m.beta_note_sample({ name: framework })}
      </p>
      <FrameworkDialog />
    </div>
  );
}
