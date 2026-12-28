import { Button } from "@jasro/button.tsx";
import { Command, CommandGroup, CommandItem } from "@jasro/command.tsx";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@jasro/dialog.tsx";
import { Kbd } from "@jasro/kbd.tsx";
import { Text } from "@jasro/typography.tsx";
import { Link } from "@tanstack/react-router";
import { SearchIcon } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

import { getBlockGroups } from "@/pages/blocks/blocks-list.ts";
import { getDocsGroups } from "@/pages/docs/docs-pages.ts";
import { m } from "@/paraglide/messages.js";

const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform);
const neverChanges = () => () => {};

/** Поиск по документации: кнопка в шапке и сочетание Ctrl+K. */
export function Search() {
  const [open, setOpen] = useState(false);
  const mac = useSyncExternalStore(neverChanges, isMac, () => false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // code, а не key: в русской раскладке на этой клавише «л»
      if (event.code !== "KeyK" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      // Поверх другого окна поиск не открываем
      setOpen((current) => !current && !document.querySelector("[role=dialog]"));
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label={m.search_label()}
        render={
          <Button
            variant="outline"
            className="font-normal text-muted max-xl:size-9 max-xl:border-transparent max-xl:p-0 max-xl:text-fg xl:mr-2 xl:w-48 xl:justify-start"
          />
        }
      >
        <SearchIcon />
        <span className="max-xl:hidden">{m.search_label()}</span>
        <Kbd className="-mr-1.5 ml-auto max-xl:hidden">{mac ? "⌘ K" : "Ctrl K"}</Kbd>
      </DialogTrigger>
      <DialogContent className="mt-[10svh] flex max-h-[80svh] max-w-xl flex-col self-start overflow-hidden p-0">
        <DialogTitle className="sr-only">{m.search_title()}</DialogTitle>
        <Command
          placeholder={m.search_placeholder()}
          empty={m.search_empty()}
          label={m.search_title()}
          className="rounded-none border-0"
        >
          {getDocsGroups().map((group) => (
            <CommandGroup key={group.title} label={group.title}>
              {group.items.map(({ title, to, words, description }) => (
                <CommandItem
                  key={to}
                  value={title}
                  keywords={`${words} ${description}`}
                  onClick={() => setOpen(false)}
                  render={<Link to={to} />}
                >
                  <span className="shrink-0 font-medium">{title}</span>
                  <Text as="span" size="sm" muted className="truncate">
                    {description}
                  </Text>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
          <CommandGroup label={m.nav_themes()}>
            <CommandItem
              value={m.themes_title()}
              keywords={`${m.themes_words()} ${m.themes_description()}`}
              onClick={() => setOpen(false)}
              render={<Link to="/themes" />}
            >
              <span className="shrink-0 font-medium">{m.themes_title()}</span>
              <Text as="span" size="sm" muted className="truncate">
                {m.themes_description()}
              </Text>
            </CommandItem>
          </CommandGroup>
          {getBlockGroups().map((group) => (
            <CommandGroup key={group.title} label={`${m.nav_blocks()}: ${group.title}`}>
              {group.items.map(({ id, title, words, description }) => (
                <CommandItem
                  key={id}
                  value={title}
                  keywords={`${words} ${description}`}
                  onClick={() => setOpen(false)}
                  render={<Link to="/blocks/$block" params={{ block: id }} />}
                >
                  <span className="shrink-0 font-medium">{title}</span>
                  <Text as="span" size="sm" muted className="truncate">
                    {description}
                  </Text>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </Command>
      </DialogContent>
    </Dialog>
  );
}
