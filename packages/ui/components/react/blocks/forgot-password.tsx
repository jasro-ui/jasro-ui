"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Heading, Text } from "../typography";

export interface ForgotPasswordProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send the letter with a link here. Throw an Error to show its text above the field. */
  onSend?: (email: string) => void | Promise<void>;
  loginHref?: string;
}

export function ForgotPassword({
  onSend,
  loginHref = "/login",
  className,
  ...props
}: ForgotPasswordProps) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setError("");
    setLoading(true);
    try {
      await onSend?.(email);
      setSentTo(email);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      {/* It does not say whether there is such an account: strangers should not learn that. */}
      <div role="status" className="grid gap-1">
        <Heading>{sentTo ? "Check your email" : "Forgot your password?"}</Heading>
        <Text size="sm" muted className="wrap-anywhere">
          {sentTo
            ? `If there is an account for ${sentTo}, a link for a new password is already there.`
            : "Enter your email and we will send a link for a new one."}
        </Text>
      </div>

      {sentTo ? (
        <Button variant="outline" size="lg" onClick={() => setSentTo("")} className="w-full">
          Use another email
        </Button>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid gap-2">
            <Label htmlFor={id}>Email</Label>
            <Input
              id={id}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <Button type="submit" size="lg" loading={loading} className="w-full">
            Send the link
          </Button>
        </form>
      )}

      <Text size="sm" className="text-center">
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
