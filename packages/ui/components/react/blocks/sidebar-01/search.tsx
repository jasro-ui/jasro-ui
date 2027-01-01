"use client";

import { useEffect, useState } from "react";
import { Command, CommandGroup, CommandItem } from "../../command";
import { Dialog, DialogContent, DialogTitle } from "../../dialog";
import { Kbd } from "../../kbd";
import { SidebarItem, useSidebar } from "../../sidebar";
import { Icon } from "./icon";
import { groups, type LinkTo } from "./pages";

/** Search in the pages. It opens with the "/" key too. */
export function Search({ linkTo }: { linkTo: LinkTo }) {
  const [open, setOpen] = useState(false);
  const { closePanel } = useSidebar();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      // In a field it is an ordinary letter.
      const target = event.target as HTMLElement;
      if (target.isContentEditable || target.closest("input, textarea, select")) return;
      event.preventDefault();
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <SidebarItem
        icon={<Icon path="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM10.75 10.75 14 14" />}
        badge={<Kbd>/</Kbd>}
        onClick={() => setOpen(true)}
      >
        Search
      </SidebarItem>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <DialogTitle className="sr-only">Search in pages</DialogTitle>
          <Command placeholder="Where to?" className="rounded-none border-0">
            {groups.map(({ title, pages }) => (
              <CommandGroup key={title} label={title}>
                {pages
                  .flatMap((item) => item.pages ?? item)
                  .map((item) => {
                    const { href, onClick } = linkTo(item);
                    return (
                      <CommandItem
                        key={item.title}
                        value={item.title}
                        render={<a href={href} />}
                        onClick={(event) => {
                          onClick(event);
                          setOpen(false);
                          closePanel();
                        }}
                      >
                        {item.title}
                      </CommandItem>
                    );
                  })}
              </CommandGroup>
            ))}
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
