"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Accordion, AccordionItem } from "../accordion";
import { Tab, Tabs, TabsList, TabsPanel } from "../tabs";
import { Heading, Text } from "../typography";

// An example: put your own topics and questions here.
const topics = [
  {
    id: "start",
    title: "Start",
    questions: [
      {
        title: "How long does it take to start?",
        text: "About five minutes. Create an account and bring your list from a spreadsheet.",
      },
      {
        title: "Does it work on a phone?",
        text: "Yes, in the browser. There is nothing to install.",
      },
      {
        title: "Can I invite my team?",
        text: "Yes. Send a link, and choose for each person what they may see and change.",
      },
    ],
  },
  {
    id: "payment",
    title: "Payment",
    questions: [
      {
        title: "Do I need a card to try it?",
        text: "No. We ask for a card only when you change the plan.",
      },
      {
        title: "Can I change the plan later?",
        text: "Yes, at any time. You will only pay the difference.",
      },
    ],
  },
  {
    id: "data",
    title: "Data",
    questions: [
      {
        title: "What happens to my data if I leave?",
        text: "Download everything in one file. We delete the rest after 30 days.",
      },
      {
        title: "Who can see my projects?",
        text: "Only the people you invited.",
      },
    ],
  },
];

/** Many questions, divided into topics. */
export function FaqTopics({ className, ...props }: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("grid w-full max-w-2xl gap-6", className)} {...props}>
      <Heading className="text-center">What do you want to know?</Heading>
      <Tabs defaultValue={topics[0]!.id}>
        <TabsList aria-label="Topics" className="mx-auto">
          {topics.map(({ id, title }) => (
            <Tab key={id} value={id}>
              {title}
            </Tab>
          ))}
        </TabsList>
        {topics.map(({ id, questions }) => (
          <TabsPanel key={id} value={id}>
            <Accordion>
              {questions.map(({ title, text }) => (
                <AccordionItem key={title} title={title}>
                  <Text size="sm" muted>
                    {text}
                  </Text>
                </AccordionItem>
              ))}
            </Accordion>
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
