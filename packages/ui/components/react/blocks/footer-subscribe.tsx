"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Input } from "../input";
import { Label } from "../label";
import { Text } from "../typography";

// An example: put your own pages here.
const columns = [
  {
    title: "Product",
    links: [
      { title: "Features", href: "#features" },
      { title: "Prices", href: "#prices" },
      { title: "What is new", href: "#news" },
    ],
  },
  {
    title: "Company",
    links: [
      { title: "About us", href: "#about" },
      { title: "Blog", href: "#blog" },
      { title: "Jobs", href: "#jobs" },
    ],
  },
  {
    title: "Help",
    links: [
      { title: "Questions", href: "#questions" },
      { title: "Contacts", href: "#contacts" },
      { title: "Status", href: "#status" },
    ],
  },
];

export interface FooterSubscribeProps extends Omit<ComponentProps<"footer">, "children"> {
  /** Save the email here. Throw an Error to show its text under the field. */
  onSubscribe?: (email: string) => void | Promise<void>;
}

/** Links in columns and a field for an email: news once a month. */
export function FooterSubscribe({ onSubscribe, className, ...props }: FooterSubscribeProps) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setError("");
    setLoading(true);
    try {
      await onSubscribe?.(email);
      setDone(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer
      className={twMerge("@container w-full border-t border-line bg-bg px-4 text-fg", className)}
      {...props}
    >
      <div className="mx-auto grid max-w-6xl gap-10 py-12 @3xl:grid-cols-[1fr_20rem] @3xl:gap-16">
        <div className="grid grid-cols-2 gap-8 @xl:grid-cols-3">
          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="grid content-start gap-3 text-sm">
              <p className="font-medium">{title}</p>
              <ul className="grid gap-2">
                {links.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.href}
                      className="rounded-(--jasro-radius-sm) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary text-muted transition-colors duration-(--jasro-speed-fast) hover:text-fg"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="grid content-start gap-3">
          <div className="text-sm">
            <Label htmlFor={id}>News once a month</Label>
            <Text size="sm" muted>
              What is new and nothing else.
            </Text>
          </div>
          <Text size="sm" role="status" className="empty:hidden">
            {done && "Done! See you in the next letter."}
          </Text>
          {!done && (
            <form onSubmit={onSubmit} className="grid gap-2">
              <div className="flex gap-2">
                <Input
                  id={id}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={`${id}-error`}
                  className="min-w-0 flex-1"
                  required
                />
                <Button type="submit" loading={loading}>
                  Subscribe
                </Button>
              </div>
              <p id={`${id}-error`} role="alert" className="text-sm text-danger empty:hidden">
                {error}
              </p>
            </form>
          )}
        </div>
      </div>
      <Text size="sm" muted className="mx-auto max-w-6xl border-t border-line py-4">
        © Acme
      </Text>
    </footer>
  );
}
