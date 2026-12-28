"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Heading, Text } from "../typography";
import { VerifyCode } from "./verify-code";

export interface LoginCodeProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send a code to this email here. It is also called for a new code. */
  onSend?: (email: string) => void | Promise<void>;
  /** Check the code here. Throw an Error to show its text under the cells. */
  onVerify?: (email: string, code: string) => void | Promise<void>;
}

/** Signing in without a password: an email, then a code from the letter. */
export function LoginCode({ onSend, onVerify, className, ...props }: LoginCodeProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSend?.(email);
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className={twMerge("grid w-full max-w-sm justify-items-center gap-4", className)} {...props}>
        <VerifyCode
          contact={email}
          onVerify={(code) => onVerify?.(email, code)}
          onResend={() => onSend?.(email)}
        />
        <Button variant="ghost" size="sm" onClick={() => setSent(false)}>
          Use another email
        </Button>
      </div>
    );
  }

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div className="grid gap-1">
        <Heading>Sign in or sign up</Heading>
        <Text size="sm" muted>
          No password: we will send a code to your email.
        </Text>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        <div className="grid gap-2">
          <Label htmlFor={id}>Email</Label>
          <Input
            id={id}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <Button type="submit" size="lg" loading={loading} className="w-full">
          Send a code
        </Button>
      </form>
    </Card>
  );
}
