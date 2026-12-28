"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Accordion, AccordionItem } from "../accordion";
import { buttonClass } from "../button";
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

export interface FaqSplitProps extends Omit<ComponentProps<"section">, "children"> {
  contactHref?: string;
}

/** The heading and a way to ask on the left, the questions on the right. */
export function FaqSplit({ contactHref = "/contact", className, ...props }: FaqSplitProps) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <div className="grid gap-8 @3xl:grid-cols-[18rem_minmax(0,1fr)] @3xl:gap-16">
        <div className="grid content-start justify-items-start gap-4">
          <Heading>Questions and answers</Heading>
          <Text muted>Did not find yours? Write to us, a person will answer.</Text>
          <a href={contactHref} className={buttonClass({ variant: "outline" })}>
            Ask a question
          </a>
        </div>
        <Accordion>
          {questions.map(({ title, text }) => (
            <AccordionItem key={title} title={title}>
              <Text size="sm" muted>
                {text}
              </Text>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
