"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

// An example: put your own letters here.
const letters = [
  {
    id: 1,
    from: "Aziza Karimova",
    subject: "New icons",
    time: "10:24",
    text: "Hi! The first ten icons are ready. Have a look and tell me if the line is too thin. The rest will be there by Friday.",
    unread: true,
  },
  {
    id: 2,
    from: "Timur Aliev",
    subject: "Payment by card",
    time: "09:10",
    text: "It works in the test mode. I still have to check what happens when the bank says no.",
    unread: true,
  },
  {
    id: 3,
    from: "Olga Petrova",
    subject: "Meeting on Thursday",
    time: "Yesterday",
    text: "Can we move it to 15:00? I have a call with a customer before lunch.",
    unread: false,
  },
  {
    id: 4,
    from: "Daniel Kim",
    subject: "Search",
    time: "Monday",
    text: "I found out why it is slow: we ask the server on every key. A short pause fixes it.",
    unread: false,
  },
];

export interface DashboardMailProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send the answer here. */
  onReply?: (id: number, text: string) => void | Promise<void>;
}

/** A list of letters and the open one next to it. When there is little room, one at a time. */
export function DashboardMail({ onReply, className, ...props }: DashboardMailProps) {
  const [current, setCurrent] = useState(letters[0]!);
  const [opened, setOpened] = useState(false);
  const [read, setRead] = useState([letters[0]!.id]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  function open(letter: (typeof letters)[number]) {
    setCurrent(letter);
    setOpened(true);
    setRead((ids) => [...ids, letter.id]);
    setStatus("");
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("");
    setLoading(true);
    try {
      await onReply?.(current.id, String(new FormData(form).get("text")));
      form.reset();
      setStatus("Sent");
    } catch (reason) {
      setStatus(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("@container min-h-dvh w-full bg-bg text-fg", className)} {...props}>
      <div className="grid min-h-[inherit] @3xl:grid-cols-[20rem_minmax(0,1fr)]">
        <section
          aria-label="Letters"
          className={twMerge("border-line @3xl:block @3xl:border-r", opened && "hidden")}
        >
          <Heading size={3} className="p-4">
            Inbox
          </Heading>
          <ul className="grid gap-0.5 px-2 pb-2">
            {letters.map((letter) => (
              <li key={letter.id}>
                <button
                  type="button"
                  aria-current={letter === current || undefined}
                  onClick={() => open(letter)}
                  className="grid w-full cursor-pointer gap-0.5 rounded-(--jasro-radius) p-3 text-left text-sm transition-colors duration-(--jasro-speed-fast) hover:bg-faint focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary @3xl:aria-current:bg-soft"
                >
                  <span className="flex items-center gap-2">
                    <span className="truncate font-medium">{letter.from}</span>
                    {letter.unread && !read.includes(letter.id) && (
                      <span className="size-2 shrink-0 rounded-full bg-primary">
                        <span className="sr-only">Not read</span>
                      </span>
                    )}
                    <span className="ml-auto shrink-0 text-xs text-muted">{letter.time}</span>
                  </span>
                  <span className="truncate">{letter.subject}</span>
                  <span className="truncate text-muted">{letter.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <article
          key={current.id}
          className={twMerge(
            "min-w-0 flex-col gap-6 p-4 @3xl:flex @3xl:p-6",
            opened ? "flex" : "hidden",
          )}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpened(false)}
            className="self-start @3xl:hidden"
          >
            All letters
          </Button>
          <header className="flex items-center gap-3">
            <Avatar name={current.from} size="xl" aria-hidden="true" />
            <div className="min-w-0">
              <Heading size={4}>{current.subject}</Heading>
              <Text size="sm" muted>
                {current.from}, {current.time}
              </Text>
            </div>
          </header>
          <Text className="max-w-prose">{current.text}</Text>
          <form onSubmit={onSubmit} className="mt-auto grid gap-3">
            <Textarea
              name="text"
              aria-label="Your answer"
              placeholder={`Answer ${current.from}`}
              required
            />
            <div className="flex items-center gap-3">
              <Button type="submit" loading={loading}>
                Send
              </Button>
              <Text size="sm" muted role="status">
                {status}
              </Text>
            </div>
          </form>
        </article>
      </div>
    </div>
  );
}
