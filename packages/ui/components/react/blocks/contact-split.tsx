import { twMerge } from "tailwind-merge";
import { Heading, Text } from "../typography";
import { Contact, type ContactProps } from "./contact";

// An example: put your own contacts here.
const contacts = [
  { title: "Email", text: "hello@example.com", href: "mailto:hello@example.com" },
  { title: "Phone", text: "+1 555 123 4567", href: "tel:+15551234567" },
  { title: "Office", text: "1 Main Street, open on weekdays from 9 to 18" },
];

/** Other ways to reach you on the left, the form on the right. */
export function ContactSplit({ className, ...props }: ContactProps) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)}>
      <div className="grid items-start gap-8 @3xl:grid-cols-2 @3xl:gap-16">
        <div className="grid gap-6 @3xl:pt-6">
          <div className="grid gap-2">
            <Heading size={1}>Let’s talk</Heading>
            <Text muted>Tell us what you need. If a letter is too slow, call us.</Text>
          </div>
          <dl className="grid gap-4 text-sm">
            {contacts.map(({ title, text, href }) => (
              <div key={title} className="grid gap-0.5 border-t border-line pt-4">
                <dt className="text-muted">{title}</dt>
                <dd className="font-medium">
                  {href ? (
                    <a
                      href={href}
                      className="rounded-(--jasro-radius-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary underline-offset-4 hover:underline"
                    >
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Contact className="max-w-none" {...props} />
      </div>
    </section>
  );
}
