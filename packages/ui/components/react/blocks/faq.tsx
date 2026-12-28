"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Accordion, AccordionItem } from "../accordion";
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

/** Questions one under another. A click opens the answer. */
export function Faq({ className, ...props }: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("grid w-full max-w-2xl gap-6", className)} {...props}>
      <Heading className="text-center">Questions and answers</Heading>
      <Accordion defaultValue={[questions[0]!.title]}>
        {questions.map(({ title, text }) => (
          <AccordionItem key={title} value={title} title={title}>
            <Text size="sm" muted>
              {text}
            </Text>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
