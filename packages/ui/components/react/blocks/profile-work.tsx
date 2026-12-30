import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";
import type { Person } from "./profile";

export interface ProfileWorkProps extends Omit<ComponentProps<"section">, "children"> {
  person: Person;
  email: string;
  jobs: { years: string; title: string; company: string; text: string }[];
  skills: string[];
}

/** A page of a specialist: where they worked, what they can do and how to write to them. */
export function ProfileWork({
  person,
  email,
  jobs,
  skills,
  className,
  ...props
}: ProfileWorkProps) {
  return (
    <section className={twMerge("@container grid w-full max-w-2xl gap-12", className)} {...props}>
      <div className="grid justify-items-start gap-5">
        <Avatar name={person.name} src={person.photo} className="size-16 text-lg" />
        <div className="grid gap-1">
          <Heading level={2} size={1}>
            {person.name}
          </Heading>
          <Text size="lg" muted>
            {person.job}
          </Text>
        </div>
        <Text>{person.about}</Text>
        <a href={`mailto:${email}`} className={buttonClass({ size: "lg" })}>
          Write a letter
        </a>
      </div>
      <div className="grid gap-5">
        <Heading level={3}>Work</Heading>
        <ol className="grid gap-6">
          {jobs.map(({ years, title, company, text }) => (
            <li
              key={`${company} ${years}`}
              className="grid gap-x-6 gap-y-1 border-t border-line pt-6 @lg:grid-cols-[8rem_1fr]"
            >
              <span className="text-sm/6 text-muted tabular-nums">{years}</span>
              <div className="grid gap-1">
                <p className="font-medium">
                  {title}, {company}
                </p>
                <Text size="sm" muted>
                  {text}
                </Text>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="grid gap-4">
        <Heading level={3}>Can do</Heading>
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill}>
              <Badge variant="soft" className="h-7 px-2.5 text-sm">
                {skill}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
