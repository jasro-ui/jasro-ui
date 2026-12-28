"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Accordion, AccordionItem } from "../accordion";
import { Input } from "../input";
import { Heading, Text } from "../typography";

// An example: put your own questions here.
const questions = [
  {
    title: "How long does it take to start?",
    text: "About five minutes. Create an account and bring your list from a spreadsheet.",
  },
  {
    title: "Do I need a card to try it?",
    text: "No. The free plan has no time limit, and we ask for a card only when you change it.",
  },
  {
    title: "Can I invite my team?",
    text: "Yes. Send a link, and choose for each person what they may see and change.",
  },
  {
    title: "What happens to my data if I leave?",
    text: "Download everything in one file. We delete the rest after 30 days.",
  },
  {
    title: "Does it work on a phone?",
    text: "Yes, in the browser. There is nothing to install.",
  },
];

export interface FaqSearchProps extends Omit<ComponentProps<"section">, "children"> {
  contactHref?: string;
}

/** A field above the questions: the list gets shorter while the visitor types. */
export function FaqSearch({ contactHref = "/contact", className, ...props }: FaqSearchProps) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const found = questions.filter(({ title, text }) =>
    `${title} ${text}`.toLowerCase().includes(search),
  );

  return (
    <section className={twMerge("grid w-full max-w-2xl gap-6", className)} {...props}>
      <div className="grid gap-4 text-center">
        <Heading>How can we help?</Heading>
        <Input
          type="search"
          aria-label="Search in the questions"
          placeholder="For example, card"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-11"
        />
      </div>
      <Accordion>
        {found.map(({ title, text }) => (
          <AccordionItem key={title} title={title}>
            <Text size="sm" muted>
              {text}
            </Text>
          </AccordionItem>
        ))}
      </Accordion>
      <div role="status" className="empty:hidden">
        {found.length === 0 && (
          <Text size="sm" muted className="text-center">
            Nothing found.{" "}
            <a
              href={contactHref}
              className="rounded-(--jasro-radius-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary font-medium text-fg underline underline-offset-4"
            >
              Ask us
            </a>
          </Text>
        )}
      </div>
    </section>
  );
}
