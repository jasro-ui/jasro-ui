"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Card } from "../card";
import { Textarea } from "../textarea";
import { Heading } from "../typography";

export interface Mail05Message {
  id: number;
  text: string;
  time?: string;
  /** Your message: it stands on the right. */
  isMine?: boolean;
}

const example: Mail05Message[] = [
  { id: 1, text: "Hi! Is the oak chair still in stock?", time: "10:20", isMine: true },
  { id: 2, text: "Hello! Yes, we have four of them.", time: "10:21" },
  { id: 3, text: "Would you like one or more?", time: "10:21" },
  { id: 4, text: "Two, please. Can you bring them on Friday?", time: "10:24", isMine: true },
];

export interface Mail05Props extends Omit<ComponentProps<"div">, "children"> {
  name?: string;
  status?: string;
  messages?: Mail05Message[];
  /** Send the message here. The text that comes back shows as an answer. */
  onSend?: (text: string) => void | Promise<string | void>;
}

/** A chat with a person, with support or with an assistant. Enter sends, Shift and Enter is a new line. */
export function Mail05({
  name = "Aziza Karimova",
  status = "Online",
  messages: start = example,
  onSend,
  className,
  ...props
}: Mail05Props) {
  const [messages, setMessages] = useState(start);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState("");
  const list = useRef<HTMLDivElement>(null);

  // The last message is always in sight.
  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, [messages, isTyping]);

  function add(text: string, isMine: boolean) {
    setMessages((all) => [...all, { id: (all.at(-1)?.id ?? 0) + 1, text, isMine }]);
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("text")).trim();
    if (!text || isTyping) return;
    form.reset();
    setError("");
    add(text, true);
    setIsTyping(true);
    try {
      const answer = await onSend?.(text);
      if (answer) add(answer, false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The message was not sent. Try again.");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={twMerge("w-full text-fg", className)} {...props}>
      <Card className="flex h-120 flex-col p-0">
        <header className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Avatar name={name} size="lg" aria-hidden="true" />
          <div>
            <Heading level={3} size={4} className="text-sm/5">
              {name}
            </Heading>
            <p className="text-xs text-muted">{isTyping ? "Typing…" : status}</p>
          </div>
        </header>
        <div
          ref={list}
          role="log"
          aria-label={`Chat with ${name}`}
          // The list scrolls, so it can be reached from the keyboard.
          tabIndex={0}
          className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-4 text-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
        >
          {messages.map(({ id, text, time, isMine }) => (
            <div
              key={id}
              className={twMerge(
                "max-w-4/5 rounded-(--jasro-radius-xl) px-3 py-2",
                isMine ? "self-end bg-primary text-primary-fg" : "self-start bg-soft",
              )}
            >
              <p className="wrap-anywhere whitespace-pre-line">{text}</p>
              {time && <p className="mt-0.5 text-right text-xs opacity-70">{time}</p>}
            </div>
          ))}
          {isTyping && (
            <div
              aria-hidden="true"
              className="flex gap-1 self-start rounded-(--jasro-radius-xl) bg-soft px-3 py-3.5"
            >
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  style={{ animationDelay: `${delay}ms` }}
                  className="size-1.5 animate-pulse rounded-full bg-muted motion-reduce:animate-none"
                />
              ))}
            </div>
          )}
        </div>
        <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-line p-3">
          <Textarea
            name="text"
            aria-label="Message"
            placeholder="Message"
            rows={1}
            aria-invalid={error ? true : undefined}
            onKeyDown={(event) => {
              // Enter also ends a word in Japanese and Chinese: then it does not send.
              if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }}
            className="max-h-32 min-h-8 flex-1 resize-none pointer-coarse:min-h-10"
          />
          <Button type="submit" iconOnly aria-label="Send">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 13V3M4 7l4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
        </form>
        <p role="alert" className="px-4 pb-3 text-sm text-danger empty:hidden">
          {error}
        </p>
      </Card>
    </div>
  );
}
