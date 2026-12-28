import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Heading, Text } from "../typography";

// An example: put your own contacts here.
const ways = [
  {
    title: "Chat",
    text: "The fastest way, on weekdays from 9 to 18.",
    action: "Open the chat",
    href: "#chat",
    icon: "M2.5 3.5h11v7.5H7.5L4.5 13.5V11h-2z",
  },
  {
    title: "Email",
    text: "For long questions and files. We answer within a day.",
    action: "Write a letter",
    href: "mailto:hello@example.com",
    icon: "M2 3.5h12v9H2zM2.5 4 8 8.5 13.5 4",
  },
  {
    title: "Phone",
    text: "When it cannot wait.",
    action: "Call",
    href: "tel:+15551234567",
    icon: "M5 1.75h6a1 1 0 0 1 1 1v10.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2.75a1 1 0 0 1 1-1ZM7 12h2",
  },
];

/** No form: three ways to reach you, and when to use each. */
export function ContactCards({ className, ...props }: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <div className="grid gap-2 text-center">
        <Heading>How to reach us</Heading>
        <Text muted>Choose what is easier for you.</Text>
      </div>
      <ul className="mt-8 grid gap-4 @3xl:grid-cols-3">
        {ways.map(({ title, text, action, href, icon }) => (
          <li key={title} className="grid">
            <Card className="flex flex-col items-start gap-4 p-6">
              <span className="grid size-10 place-items-center rounded-(--jasro-radius) bg-soft">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-5">
                  <path
                    d={icon}
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div className="grid gap-1">
                <Heading level={3} size={4}>
                  {title}
                </Heading>
                <Text size="sm" muted>
                  {text}
                </Text>
              </div>
              <a href={href} className={buttonClass({ variant: "outline", className: "mt-auto" })}>
                {action}
              </a>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
