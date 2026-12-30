"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { InputOTP } from "../input-otp";
import { Label } from "../label";
import { Code, Heading, Text } from "../typography";

const CODE_LENGTH = 6;

export interface VerifyCode05Props extends Omit<ComponentProps<"div">, "children"> {
  /** The address of the picture with the QR code. Your server makes it from the secret. */
  qr: string;
  /** The same secret as text, for those who cannot scan. */
  secret: string;
  /** Check the first code here. Throw an Error to show its text under the cells. */
  onVerify?: (code: string) => void | Promise<void>;
}

/** Turning on the two-step check: scan the QR code, then type the first code from the app. */
export function VerifyCode05({
  qr,
  secret,
  onVerify,
  className,
  ...props
}: VerifyCode05Props) {
  const id = useId();
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function copy() {
    await navigator.clipboard.writeText(secret);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function verify(value: string) {
    setError("");
    setLoading(true);
    try {
      await onVerify?.(value);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className={twMerge("grid w-full max-w-sm grid-cols-1 gap-6 p-6", className)} {...props}>
      <div className="grid gap-1 text-center">
        <Heading>Protect your account</Heading>
        <Text size="sm" muted>
          Scan this with an authenticator app on your phone.
        </Text>
      </div>

      {/* A QR code is read only when it is dark on white, in both themes. */}
      <img
        src={qr}
        alt="QR code for the authenticator app"
        className="size-44 justify-self-center rounded-(--jasro-radius-lg) border border-line bg-white p-2"
      />
      <div className="flex min-w-0 items-center justify-between gap-2">
        <Code className="min-w-0 truncate text-sm">{secret}</Code>
        <Button variant="outline" size="sm" onClick={() => void copy()}>
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void verify(code);
        }}
        className="grid min-w-0 grid-cols-1 gap-4"
      >
        <div className="grid min-w-0 grid-cols-1 gap-2">
          <Label htmlFor={id} className="text-center">Code from the app</Label>
          <InputOTP
            id={id}
            length={CODE_LENGTH}
            split={3}
            className="justify-self-center"
            value={code}
            onValueChange={(next) => {
              setCode(next);
              setError("");
            }}
            disabled={loading}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-error`}
          />
          <Text id={`${id}-error`} role="alert" size="sm" className="text-center text-danger empty:hidden">
            {error}
          </Text>
        </div>
        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={code.length < CODE_LENGTH}
          className="mt-2 w-full"
        >
Turn on
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>)}
</Button>
      </form>
    </Card>
  );
}
