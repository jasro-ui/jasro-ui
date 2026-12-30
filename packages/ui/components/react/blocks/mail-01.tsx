"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Badge } from "../badge";
import { Button } from "../button";
import { Input } from "../input";
import { Tab, Tabs, TabsList } from "../tabs";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

export interface Mail01Letter {
  id: number;
  from: string;
  subject: string;
  time: string;
  text: string;
  label?: string;
  isNew?: boolean;
  isStarred?: boolean;
  /** What you have answered. */
  answers?: string[];
}

const example: Mail01Letter[] = [
  {
    id: 1,
    from: "Aziza Karimova",
    subject: "New icons",
    label: "Design",
    isStarred: true,
    time: "10:24",
    text: "Hi! The first ten icons are ready.\n\nHave a look and tell me if the line is too thin. I made it a bit lighter than the old one, so next to the text it looks calmer.\n\nThe rest will be there by Friday.",
    isNew: true,
  },
  {
    id: 2,
    from: "Timur Aliev",
    subject: "Payment by card",
    label: "Code",
    time: "09:10",
    text: "It works in the test mode. I still have to check what happens when the bank says no.",
    isNew: true,
  },
  {
    id: 3,
    from: "Olga Petrova",
    subject: "Meeting on Thursday",
    time: "Yesterday",
    text: "Can we move it to 15:00? I have a call with a customer before lunch.",
  },
  {
    id: 4,
    from: "Daniel Kim",
    subject: "Search",
    label: "Code",
    time: "Monday",
    text: "I found out why it is slow: we ask the server on every key. A short pause fixes it.",
  },
];

export interface Mail01Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  letters?: Mail01Letter[];
  /** Send the answer here. */
  onReply?: (id: number, text: string) => void | Promise<void>;
  onStar?: (id: number, isStarred: boolean) => void;
  onArchive?: (id: number) => void;
}

/** A list of letters and the open one next to it. When there is little room, one at a time. */
export function Mail01({
  heading = "Inbox",
  letters: start = example,
  onReply,
  onStar,
  onArchive,
  className,
  ...props
}: Mail01Props) {
  const [letters, setLetters] = useState(() =>
    // The first letter is already open next to the list.
    start.map((letter, index) => (index === 0 ? { ...letter, isNew: false } : letter)),
  );
  const [id, setId] = useState(start[0]?.id);
  const [filter, setFilter] = useState("All");
  const [opened, setOpened] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const current = letters.find((letter) => letter.id === id);
  const unread = letters.filter(({ isNew }) => isNew).length;
  const search = query.trim().toLowerCase();
  const found = letters.filter(
    ({ from, subject, text, isStarred }) =>
      (filter === "All" || isStarred) &&
      `${from} ${subject} ${text}`.toLowerCase().includes(search),
  );

  function change(letterId: number, part: Partial<Mail01Letter>) {
    setLetters((all) => all.map((item) => (item.id === letterId ? { ...item, ...part } : item)));
  }

  function open(next: number) {
    setId(next);
    setOpened(true);
    change(next, { isNew: false });
    setStatus("");
  }

  function star({ id: letterId, isStarred = false }: Mail01Letter) {
    change(letterId, { isStarred: !isStarred });
    onStar?.(letterId, !isStarred);
  }

  // The next letter takes the place of the one that is gone. On a phone the list comes back.
  function archive(gone: number) {
    const index = letters.findIndex((letter) => letter.id === gone);
    const next = letters[index + 1] ?? letters[index - 1];
    setLetters((all) => all.filter((letter) => letter.id !== gone));
    setId(next?.id);
    setOpened(false);
    setStatus("");
    onArchive?.(gone);
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    if (!current) return;
    const form = event.currentTarget;
    const text = String(new FormData(form).get("text")).trim();
    if (!text) return;
    setStatus("");
    setLoading(true);
    try {
      await onReply?.(current.id, text);
      change(current.id, { answers: [...(current.answers ?? []), text] });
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
          <div className="grid gap-3 p-4">
            <div className="flex items-center gap-2">
              <Heading size={3}>{heading}</Heading>
              {unread > 0 && <Badge variant="soft">{unread} new</Badge>}
            </div>
            <Input
              type="search"
              aria-label="Search in letters"
              placeholder="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <Tabs value={filter} onValueChange={setFilter}>
              <TabsList aria-label="What to show">
                <Tab value="All">All</Tab>
                <Tab value="Starred">Starred</Tab>
              </TabsList>
            </Tabs>
          </div>
          <ul className="grid gap-0.5 px-2 pb-2">
            {found.map((letter) => (
              <li key={letter.id}>
                <Button
                  variant="ghost"
                  aria-current={letter.id === id || undefined}
                  onClick={() => open(letter.id)}
                  className="grid h-auto w-full grid-cols-1 items-stretch justify-stretch gap-0.5 p-2.75 text-left font-normal pointer-coarse:h-auto @3xl:aria-current:bg-soft"
                >
                  <span className="flex items-center gap-2">
                    <span className="truncate font-medium">{letter.from}</span>
                    {letter.isNew && (
                      <span className="size-2 shrink-0 rounded-full bg-primary">
                        <span className="sr-only">Not read</span>
                      </span>
                    )}
                    <span className="ml-auto shrink-0 text-xs text-muted">{letter.time}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="truncate">{letter.subject}</span>
                    {letter.label && (
                      <Badge variant="outline" className="ml-auto">
                        {letter.label}
                      </Badge>
                    )}
                  </span>
                  <span className="truncate text-muted">{letter.text}</span>
                </Button>
              </li>
            ))}
            {found.length === 0 && (
              <li className="p-6 text-center text-sm text-muted">
                {letters.length > 0 ? "Nothing found" : "No letters"}
              </li>
            )}
          </ul>
        </section>

        {current ? (
        <article
          key={current.id}
          className={twMerge(
            "min-w-0 flex-col gap-6 p-4 @3xl:flex @3xl:p-6",
            opened ? "flex" : "hidden",
          )}
        >
          <header className="flex items-center gap-3">
            <Button
              variant="ghost"
              iconOnly
              aria-label="All letters"
              onClick={() => setOpened(false)}
              className="-mx-2 @3xl:hidden"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M13 8H3M7 4 3 8l4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
            <Avatar name={current.from} size="xl" aria-hidden="true" />
            <div className="min-w-0">
              <Heading size={4}>{current.subject}</Heading>
              <Text size="sm" muted>
                {current.from}, {current.time}
              </Text>
            </div>
            <Button
              variant="outline"
              iconOnly
              aria-label="Star"
              aria-pressed={current.isStarred ?? false}
              onClick={() => star(current)}
              className="ml-auto"
            >
              <svg
                viewBox="0 0 16 16"
                fill={current.isStarred ? "currentColor" : "none"}
                aria-hidden="true"
              >
                <path
                  d="m8 2 1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
            <Button
              variant="outline"
              iconOnly
              aria-label="Archive"
              onClick={() => archive(current.id)}
              className="-ml-1"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2 3h12v3H2zM3 6v7h10V6M6.5 9h3"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </header>
          <Text className="max-w-prose whitespace-pre-line">{current.text}</Text>
          {current.answers?.map((text, index) => (
              <div
                key={index}
                className="grid max-w-prose gap-1 self-end rounded-(--jasro-radius-xl) bg-soft px-4 py-3"
              >
                <span className="text-xs text-muted">You</span>
                <Text className="wrap-anywhere whitespace-pre-line">{text}</Text>
              </div>
            ))}
          <form onSubmit={onSubmit} className="mt-auto grid gap-3">
            <Textarea
              name="text"
              aria-label="Your answer"
              placeholder={`Answer ${current.from}`}
              required
            />
            <div className="flex items-center gap-3">
              <Button type="submit" loading={loading} className="group">
                Send
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={twMerge(
                    "transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none",
                    loading && "hidden",
                  )}
                >
                  <path
                    d="M3 8h10 M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
              <Text size="sm" muted role="status">
                {status}
              </Text>
            </div>
          </form>
        </article>
        ) : (
          <p className="hidden place-items-center text-sm text-muted @3xl:grid">No letters</p>
        )}
      </div>
    </div>
  );
}
