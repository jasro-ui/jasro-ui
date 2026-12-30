"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Heading, Text, TextLink } from "../typography";

export interface ForgotPassword01Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send the letter with a link here. Throw an Error to show its text above the field. */
  onSend?: (email: string) => void | Promise<void>;
  loginHref?: string;
}

export function ForgotPassword01({
  onSend,
  loginHref = "/login",
  className,
  ...props
}: ForgotPassword01Props) {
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
      <div role="status" className="grid gap-1 text-center">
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
          <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
Send the link
{/* The arrow moves a little when the mouse is over the button. */}
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"><path d="M3 8h10 M9 4l4 4-4 4" /></svg>)}
</Button>
        </form>
      )}

      <Text size="sm" className="text-center">
        <TextLink
          href={loginHref}
          
        >
          Back to sign in
        </TextLink>
      </Text>
    </Card>
  );
}
