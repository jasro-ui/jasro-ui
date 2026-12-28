"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Heading, Text } from "../typography";

export interface ResetPasswordExpiredProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send a new link to the same person here. Throw an Error to show its text. */
  onSend?: () => void | Promise<void>;
  loginHref?: string;
}

/** What to show when the link from the letter no longer works. */
export function ResetPasswordExpired({
  onSend,
  loginHref = "/login",
  className,
  ...props
}: ResetPasswordExpiredProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function send() {
    setError("");
    setLoading(true);
    try {
      await onSend?.();
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card
      className={twMerge(
        "grid w-full max-w-sm justify-items-center gap-6 p-6 text-center",
        className,
      )}
      {...props}
    >
      <span className="grid size-12 place-items-center rounded-full bg-soft">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
          <path
            d={sent ? "m5 12.5 4.5 4.5L19 7" : "M12 7v5l3.5 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div role="status" className="grid gap-1">
        <Heading>{sent ? "New link sent" : "This link is too old"}</Heading>
        <Text size="sm" muted>
          {sent
            ? "Open the latest letter: the earlier links do not work."
            : "For your safety it works only for an hour. Get a new one."}
        </Text>
      </div>
      {error && <Alert variant="danger" title={error} className="text-left" />}
      {!sent && (
        <Button size="lg" loading={loading} onClick={() => void send()} className="w-full">
          Send a new link
        </Button>
      )}
      <Text size="sm">
        <a
          href={loginHref}
          className="rounded-(--jasro-radius-sm) font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Back to sign in
        </a>
      </Text>
    </Card>
  );
}
