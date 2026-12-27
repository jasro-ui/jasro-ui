import { Badge } from "@jasro/badge.tsx";
import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";
import type { ReactNode } from "react";

import { Command } from "@/pages/home/components/command.tsx";
import { m } from "@/paraglide/messages.js";

const components: { name: string; text: () => string; sample: () => ReactNode }[] = [
  {
    name: "Button",
    text: m.list_button,
    sample: () => (
      <div className="flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    ),
  },
  {
    name: "Input",
    text: m.list_input,
    sample: () => <Input placeholder={m.demo_name()} aria-label={m.demo_name()} />,
  },
  {
    name: "Badge",
    text: m.list_badge,
    sample: () => (
      <div className="flex flex-wrap gap-2">
        <Badge>Primary</Badge>
        <Badge variant="soft">Soft</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    ),
  },
  { name: "Card", text: m.list_card, sample: () => <Card>{m.list_card_sample()}</Card> },
];

/** Всё, что сейчас есть в библиотеке: живой компонент и команда, которая его добавит. */
export function ComponentList() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6">
      <h2 className="text-2xl font-semibold tracking-tight">{m.list_title()}</h2>
      <p className="mt-3 text-muted-foreground">{m.list_text()}</p>
      <ul className="mt-10 border-b">
        {components.map(({ name, text, sample }) => (
          <li
            key={name}
            className="grid items-center gap-5 border-t py-8 lg:grid-cols-[12rem_1fr_18rem] lg:gap-10"
          >
            <div>
              <h3 className="text-lg font-medium">{name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text()}</p>
            </div>
            {sample()}
            <Command>{`npx jasro-ui add ${name.toLowerCase()}`}</Command>
          </li>
        ))}
      </ul>
    </section>
  );
}
