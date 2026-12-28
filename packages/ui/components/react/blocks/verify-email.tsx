"use client";

import { type ComponentProps, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { Heading, Text } from "../typography";

/** How many seconds to wait before the next letter. */
const RESEND_AFTER = 30;

export interface VerifyEmailProps extends Omit<ComponentProps<"div">, "children"> {
  email: string;
  /** Send the letter once more here. Throw an Error to show its text. */
  onResend?: () => void | Promise<void>;
  /** The page where the email can be changed. */
  changeHref?: string;
}

/** Waiting for a click on the link in the letter. There is nothing to type here. */
export function VerifyEmail({
  email,
  onResend,
  changeHref = "/signup",
  className,
  ...props
}: VerifyEmailProps) {
  const [seconds, setSeconds] = useState(RESEND_AFTER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  async function resend() {
    setError("");
    setLoading(true);
    try {
      await onResend?.();
      setSeconds(RESEND_AFTER);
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
            d="M4 5.5h16A1.5 1.5 0 0 1 21.5 7v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5Zm-1 1.5 9 6.5L21 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="grid gap-1">
        <Heading>Check your email</Heading>
        <Text size="sm" muted className="wrap-anywhere">
          Open the letter we sent to <span className="font-medium text-fg">{email}</span> and press
          the button in it.
        </Text>
      </div>
      <div className="grid w-full gap-2">
        <Button
          variant="outline"
          size="lg"
          loading={loading}
          disabled={seconds > 0}
          onClick={() => void resend()}
          className="w-full tabular-nums"
        >
          {seconds > 0 ? `Send again in ${seconds} s` : "Send again"}
        </Button>
        {error && (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
      </div>
      <Text size="sm" muted>
        Wrong address?{" "}
        <a
          href={changeHref}
          className="rounded-(--jasro-radius-sm) font-medium text-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Change it
        </a>
      </Text>
    </Card>
  );
}
