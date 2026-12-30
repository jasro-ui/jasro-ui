"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Accordion, AccordionItem } from "../accordion";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

export interface Mail03Letter {
  id: number;
  from: string;
  time: string;
  text: string;
  files?: { name: string; size: string; href: string }[];
}

const example: Mail03Letter[] = [
  {
    id: 1,
    from: "Olga Petrova",
    time: "Monday, 11:02",
    text: "Hi! We open the shop on January 29. Can we have the photos before that?",
  },
  {
    id: 2,
    from: "Timur Aliev",
    time: "Monday, 15:40",
    text: "Yes. The lamps are ready, the chairs will be there on Wednesday.",
  },
  {
    id: 3,
    from: "Olga Petrova",
    time: "Today, 10:24",
    text: "Great, thank you!\n\nI put the list of all the products here. Please check the prices, two of them look strange to me.",
    files: [
      { name: "products.xlsx", size: "48 KB", href: "#" },
      { name: "shelf.jpg", size: "1.2 MB", href: "#" },
    ],
  },
];

export interface Mail03Props extends Omit<ComponentProps<"div">, "children"> {
  subject?: string;
  label?: string;
  letters?: Mail03Letter[];
  /** The name for your answers. */
  me?: string;
  /** Send the answer here. */
  onReply?: (text: string) => void | Promise<void>;
}

/** One talk by mail: old letters are folded, the last one is open, the answer is under it. */
export function Mail03({
  subject = "Photos for the opening",
  label = "Shop",
  letters: start = example,
  me = "Timur Aliev",
  onReply,
  className,
  ...props
}: Mail03Props) {
  const [letters, setLetters] = useState(start);
  const [open, setOpen] = useState(start.slice(-1).map(({ id }) => String(id)));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("text")).trim();
    if (!text) return;
    setError("");
    setLoading(true);
    try {
      await onReply?.(text);
      const id = Math.max(0, ...letters.map((letter) => letter.id)) + 1;
      setLetters([...letters, { id, from: me, time: "Now", text }]);
      setOpen([...open, String(id)]);
      form.reset();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("w-full text-fg", className)} {...props}>
      <Card className="grid grid-cols-1 gap-2">
        <header className="flex items-center gap-2">
          <Heading level={3} size={4}>
            {subject}
          </Heading>
          {label && <Badge variant="outline">{label}</Badge>}
          <span className="ml-auto shrink-0 text-sm text-muted">{letters.length} letters</span>
        </header>
        <Accordion multiple value={open} onValueChange={setOpen}>
          {letters.map(({ id, from, time, text, files }) => (
            <AccordionItem
              key={id}
              value={String(id)}
              title={
                <span className="flex min-w-0 flex-1 items-center gap-3">
                  <Avatar name={from} aria-hidden="true" />
                  <span className="grid min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="truncate">{from}</span>
                      <span className="ml-auto shrink-0 text-xs font-normal text-muted">{time}</span>
                    </span>
                    {!open.includes(String(id)) && (
                      <span className="truncate font-normal text-muted">{text}</span>
                    )}
                  </span>
                </span>
              }
            >
              <div className="grid gap-4 pl-11">
                <Text size="sm" className="wrap-anywhere whitespace-pre-line">
                  {text}
                </Text>
                {files && (
                  <ul className="flex flex-wrap gap-2">
                    {files.map(({ name, size, href }) => (
                      <li key={name}>
                        <a
                          href={href}
                          download
                          className={buttonClass({ variant: "outline", size: "sm" })}
                        >
                          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path
                              d="M8 2.5v7M5 6.5l3 3 3-3M3 13h10"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {name}
                          <span className="font-normal text-muted">{size}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </AccordionItem>
          ))}
        </Accordion>
        <form onSubmit={onSubmit} className="grid gap-3 border-t border-line pt-5">
          <Textarea name="text" aria-label="Your answer" placeholder="Your answer" required />
          <div className="flex items-center gap-3">
            <Button type="submit" loading={loading}>
              Send
            </Button>
            <Text size="sm" role="alert" className="text-danger">
              {error}
            </Text>
          </div>
        </form>
      </Card>
    </div>
  );
}
