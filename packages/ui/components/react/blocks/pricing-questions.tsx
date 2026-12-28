"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Accordion, AccordionItem } from "../accordion";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Heading, Text } from "../typography";

// An example: put your own plans and answers here.
const plans = [
  {
    id: "personal",
    title: "Personal",
    price: "$9",
    features: ["For one person", "10 projects", "Help by email"],
  },
  {
    id: "team",
    title: "Team",
    price: "$29",
    features: ["Up to 10 people", "Unlimited projects", "Answer within a day"],
    main: true,
  },
];

const questions = [
  {
    title: "Can I change the plan later?",
    text: "Yes, at any time. You will only pay the difference.",
  },
  {
    title: "What happens if I stop paying?",
    text: "Your projects stay, but you can only read them until you pay again.",
  },
  {
    title: "Can I get my money back?",
    text: "Yes, within 14 days after the first payment. Just write to us.",
  },
];

export interface PricingQuestionsProps extends Omit<ComponentProps<"section">, "children"> {
  /** Where the button of a plan leads. */
  planHref?: (plan: string) => string;
}

/** Two plans, and the answers to what people ask before they pay. */
export function PricingQuestions({
  planHref = (plan) => `/signup?plan=${plan}`,
  className,
  ...props
}: PricingQuestionsProps) {
  return (
    <section className={twMerge("@container w-full max-w-3xl", className)} {...props}>
      <Heading className="text-center">Two plans, no surprises</Heading>
      <ul className="mt-8 grid gap-4 @xl:grid-cols-2">
        {plans.map(({ id, title, price, features, main }) => (
          <li key={id} className="grid">
            <Card className="flex flex-col gap-6 p-6">
              <div>
                <Heading level={3}>{title}</Heading>
                <p className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-4xl/11 font-semibold tracking-tight tabular-nums">
                    {price}
                  </span>
                  <span className="text-sm text-muted">a month</span>
                </p>
              </div>
              <ul className="grid gap-2 text-sm">
                {features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={planHref(id)}
                className={buttonClass({
                  variant: main ? "primary" : "outline",
                  size: "lg",
                  className: "mt-auto w-full",
                })}
              >
                Choose {title}
              </a>
            </Card>
          </li>
        ))}
      </ul>
      <Heading level={3} className="mt-12">
        Questions
      </Heading>
      <Accordion className="mt-2">
        {questions.map(({ title, text }) => (
          <AccordionItem key={title} title={title}>
            <Text size="sm" muted>
              {text}
            </Text>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-muted"
    >
      <path
        d="m3.5 8.5 3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
