import { Button } from "@jasro/button.tsx";
import { Command, CommandItem } from "@jasro/command.tsx";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@jasro/dialog.tsx";
import { Kbd } from "@jasro/kbd.tsx";
import { useEffect, useState } from "react";

const pages = ["Dashboard", "Orders", "Customers", "Reports"];

export default function CommandDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.code !== "KeyJ" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      setOpen((current) => !current);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        Go to page <Kbd>Ctrl J</Kbd>
      </DialogTrigger>
      <DialogContent className="overflow-hidden p-0">
        <DialogTitle className="sr-only">Go to page</DialogTitle>
        <Command placeholder="Page name" className="rounded-none border-0">
          {pages.map((page) => (
            <CommandItem key={page} value={page} onClick={() => setOpen(false)}>
              {page}
            </CommandItem>
          ))}
        </Command>
      </DialogContent>
    </Dialog>
  );
}
