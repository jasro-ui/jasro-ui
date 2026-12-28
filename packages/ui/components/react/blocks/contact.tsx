"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

export interface ContactProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send the message here. Throw an Error to show its text above the fields. */
  onSend?: (data: { name: string; email: string; message: string }) => void | Promise<void>;
}

/** A name, an email and a message. */
export function Contact({ onSend, className, ...props }: ContactProps) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      await onSend?.({
        name: String(data.get("name")),
        email: String(data.get("email")),
        message: String(data.get("message")),
      });
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("@container grid w-full max-w-lg gap-6 p-6", className)} {...props}>
      <div role="status" className="grid gap-1">
        <Heading>{sent ? "Thank you!" : "Write to us"}</Heading>
        <Text size="sm" muted>
          {sent ? "We got your message and will answer by email." : "We answer within a day."}
        </Text>
      </div>

      {sent ? (
        <Button variant="outline" onClick={() => setSent(false)} className="justify-self-start">
          Write again
        </Button>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid gap-4 @sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={`${id}-name`}>Name</Label>
              <Input id={`${id}-name`} name="name" autoComplete="name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-message`}>Message</Label>
            <Textarea id={`${id}-message`} name="message" className="min-h-32" required />
          </div>
          <Button type="submit" size="lg" loading={loading} className="w-full">
            Send
          </Button>
        </form>
      )}
    </Card>
  );
}
