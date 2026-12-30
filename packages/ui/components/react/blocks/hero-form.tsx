"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Input } from "../input";
import { Label } from "../label";
import { Heading, Text } from "../typography";

export interface HeroFormProps extends Omit<ComponentProps<"section">, "children"> {
  /** Save the email here. Throw an Error to show its text under the field. */
  onJoin?: (email: string) => void | Promise<void>;
}

/** For a product that is not open yet: the visitor leaves an email. */
export function HeroForm({ onJoin, className, ...props }: HeroFormProps) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [joined, setJoined] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setError("");
    setLoading(true);
    try {
      await onJoin?.(email);
      setJoined(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={twMerge("@container w-full px-4 py-20 text-center", className)} {...props}>
      <div className="mx-auto grid max-w-xl justify-items-center gap-6">
        <Heading level={2} size={1} className="@2xl:text-5xl/[1.1]">
          Opening soon
        </Heading>
        <Text size="lg" muted className="text-balance">
          A calm place for the plans of the whole team. Leave your email, and we will write once: on
          the day we open.
        </Text>
        <div role="status" className="empty:hidden">
          {joined && <Text className="font-medium">Thank you! We will write to you.</Text>}
        </div>
        {!joined && (
          <form onSubmit={onSubmit} className="grid w-full max-w-md gap-2 text-left">
            <div className="flex flex-col gap-2 @md:flex-row">
              <Label htmlFor={id} className="sr-only">
                Email
              </Label>
              <Input
                id={id}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={error ? true : undefined}
                aria-describedby={`${id}-error`}
                className="h-11 min-w-0 shrink-0 @md:flex-1 @md:shrink"
                required
              />
              <Button type="submit" size="xl" loading={loading}>
                Tell me
              </Button>
            </div>
            <Text id={`${id}-error`} role="alert" size="sm" className="text-danger empty:hidden">
              {error}
            </Text>
          </form>
        )}
      </div>
    </section>
  );
}
