"use client";

import { type ComponentProps, useEffect, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { InputOTP } from "../input-otp";
import { Heading, Text } from "../typography";

const CODE_LENGTH = 6;
/** How many seconds to wait before a new code can be asked for. */
const RESEND_AFTER = 30;

export interface VerifyCodeProps extends Omit<ComponentProps<"div">, "children"> {
  /** Where the code was sent: a phone number or an email. */
  contact: string;
  /** Check the code on your server here. Throw an Error to show its text under the cells. */
  onVerify?: (code: string) => void | Promise<void>;
  onResend?: () => void | Promise<void>;
}

export function VerifyCode({ contact, onVerify, onResend, className, ...props }: VerifyCodeProps) {
  const id = useId();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(RESEND_AFTER);

  useEffect(() => {
    if (seconds === 0) return;
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  // The cells were off during the check, so the focus has to be returned.
  useEffect(() => {
    if (error) document.getElementById(id)?.focus();
  }, [error, id]);

  async function verify(value: string) {
    setError("");
    setLoading(true);
    try {
      await onVerify?.(value);
    } catch (reason) {
      setCode("");
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    setCode("");
    setError("");
    setSeconds(RESEND_AFTER);
    try {
      await onResend?.();
    } catch {
      setError("Could not send a new code. Try again.");
      setSeconds(0);
    }
  }

  return (
    <Card
      className={twMerge("grid w-full max-w-sm justify-items-center gap-6 p-6 text-center", className)}
      {...props}
    >
      <div className="grid gap-1">
        <Heading>Enter the code</Heading>
        <Text size="sm" muted>
          We sent it to <span className="font-medium whitespace-nowrap text-fg">{contact}</span>
        </Text>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void verify(code);
        }}
        className="grid w-full min-w-0 justify-items-center gap-4"
      >
        <InputOTP
          id={id}
          length={CODE_LENGTH}
          split={3}
          value={code}
          onValueChange={(next) => {
            setCode(next);
            if (next) setError("");
          }}
          onValueComplete={(next) => void verify(next)}
          disabled={loading}
          aria-label="Code"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {error && (
          <p id={`${id}-error`} role="alert" className="text-sm text-danger">
            {error}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={code.length < CODE_LENGTH}
          className="w-full"
        >
          Confirm
        </Button>
      </form>

      {seconds > 0 ? (
        <Text size="sm" muted className="tabular-nums">
          New code in {seconds} s
        </Text>
      ) : (
        <Button variant="ghost" size="sm" onClick={() => void resend()}>
          Send a new code
        </Button>
      )}
    </Card>
  );
}
