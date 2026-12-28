import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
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
  {
    title: "Is there help in my language?",
    text: "We answer in English and Russian, on weekdays from 9 to 18.",
  },
];

/** All the answers are open: nothing to press, and the page is easy to search. */
export function FaqGrid({ className, ...props }: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <Heading>Questions and answers</Heading>
      <dl className="mt-8 grid gap-x-10 gap-y-8 @xl:grid-cols-2 @4xl:grid-cols-3">
        {questions.map(({ title, text }) => (
          <div key={title} className="grid content-start gap-1.5 border-t border-line pt-4">
            <dt className="font-medium">{title}</dt>
            <dd>
              <Text size="sm" muted>
                {text}
              </Text>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
