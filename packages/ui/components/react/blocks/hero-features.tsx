import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";

// An example: put three reasons of your own here.
const features = [
  {
    title: "Ready in five minutes",
    text: "Bring your list from a spreadsheet, and that is all.",
    icon: "M8 4.5V8l2.25 1.5M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12Z",
  },
  {
    title: "Everyone sees the same",
    text: "A change is there for the whole team at once.",
    icon: "M2.5 13a3.5 3.5 0 0 1 7 0M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM10.5 3.25a2.25 2.25 0 0 1 0 4M11.5 9.75a3.5 3.5 0 0 1 2 3.25",
  },
  {
    title: "Your data stays yours",
    text: "Download everything in one file at any time.",
    icon: "M8 2v8M5 7.25 8 10.25l3-3M2.5 11.5v2h11v-2",
  },
];

export interface HeroFeaturesProps extends Omit<ComponentProps<"section">, "children"> {
  startHref?: string;
}

/** A heading with a button, and three reasons right under it. */
export function HeroFeatures({ startHref = "/signup", className, ...props }: HeroFeaturesProps) {
  return (
    <section className={twMerge("@container w-full px-4 py-16", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-12">
        <div className="grid items-end gap-6 @3xl:grid-cols-[1.4fr_1fr] @3xl:gap-12">
          <Heading level={2} size={1} className="@4xl:text-5xl/[1.1]">
            One list instead of ten chats
          </Heading>
          <div className="grid justify-items-start gap-6">
            <Text size="lg" muted>
              Tasks, dates and files live together, so nobody asks “where was that?”
            </Text>
            <a href={startHref} className={buttonClass({ size: "xl" })}>
              Try it
            </a>
          </div>
        </div>
        <ul className="grid gap-8 border-t border-line pt-8 @3xl:grid-cols-3">
          {features.map(({ title, text, icon }) => (
            <li key={title} className="grid content-start gap-2">
              <Icon path={icon} />
              <Heading level={3} size={4}>
                {title}
              </Heading>
              <Text size="sm" muted>
                {text}
              </Text>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mb-1 size-6">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
