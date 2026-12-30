"use client";

import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, useEffect, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Separator } from "../separator";
import { Heading, Text } from "../typography";
import { VerifyCode01 } from "./verify-code-01";

export interface Login04Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send a code to this email here. It is also called for a new code. */
  onSend?: (email: string) => void | Promise<void>;
  /** Check the code here. Throw an Error to show its text under the cells. */
  onVerify?: (email: string, code: string) => void | Promise<void>;
  /** Without it the Google button is not shown. */
  onGoogle?: () => void;
}

/** Signing in without a password: an email, then a code from the letter. */
export function Login04({ onSend, onVerify, onGoogle, className, ...props }: Login04Props) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const cameBack = useRef(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // The cursor returns to the email after "Change", but does not jump there when the page opens.
  useEffect(() => {
    if (!sent && cameBack.current) field.current?.focus();
  }, [sent]);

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
      <VerifyCode01
        autoFocus
        icon={<Letter opened />}
        contact={email}
        onVerify={(code) => onVerify?.(email, code)}
        onResend={() => onSend?.(email)}
        onContactChange={() => {
          cameBack.current = true;
          setSent(false);
        }}
        className={className}
        {...props}
      />
    );
  }

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div className="grid justify-items-center gap-1 text-center">
        <Letter />
        <Heading>Sign in with a code</Heading>
        <Text size="sm" muted>
          We will send it to your email. No password needed.
        </Text>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        <div className="grid gap-2">
          <Label htmlFor={id}>Email</Label>
          <Input
            ref={field}
            id={id}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
          Send a code
          {/* The arrow moves a little when the mouse is over the button. */}
          {!loading && (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"
            >
              <path d="M3 8h10 M9 4l4 4-4 4" />
            </svg>
          )}
        </Button>
      </form>

      {onGoogle && (
        <>
          <Separator>or</Separator>
          <Button variant="outline" size="lg" onClick={onGoogle} className="w-full">
            <SiGoogle aria-hidden />
            Continue with Google
          </Button>
        </>
      )}
    </Card>
  );
}

/** A closed letter on the first step and an opened one on the second. */
function Letter({ opened = false }: { opened?: boolean }) {
  return (
    <span className="mb-3 grid size-11 place-items-center rounded-(--jasro-radius-lg) border border-line bg-soft">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5"
      >
        <path
          d={
            opened
              ? "M1.75 6.5 8 2l6.25 4.5v6a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1z M2 6.75l6 4 6-4"
              : "M2.75 3.5h10.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z M2 4.5l6 4.25 6-4.25"
          }
        />
      </svg>
    </span>
  );
}
