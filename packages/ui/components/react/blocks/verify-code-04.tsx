"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { InputOTP } from "../input-otp";
import { Label } from "../label";
import { Heading, Text } from "../typography";

const CODE_LENGTH = 6;

export interface VerifyCode04Props extends Omit<ComponentProps<"div">, "children"> {
  /** Check the code here. Throw an Error to show its text under the field. */
  onVerify?: (code: string, kind: "app" | "backup") => void | Promise<void>;
}

/** The second step of signing in: a code from an authenticator app, or a backup code without it. */
export function VerifyCode04({ onVerify, className, ...props }: VerifyCode04Props) {
  const id = useId();
  const [kind, setKind] = useState<"app" | "backup">("app");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const invalid = error ? true : undefined;

  function change(next: string) {
    setCode(next);
    setError("");
  }

  async function verify(value: string) {
    setError("");
    setLoading(true);
    try {
      await onVerify?.(value, kind);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className={twMerge("grid w-full max-w-sm grid-cols-1 gap-6 p-6", className)} {...props}>
      <div className="grid gap-1 text-center">
        <Heading>Two-step check</Heading>
        <Text size="sm" muted>
          {kind === "app"
            ? "Enter the code from your authenticator app."
            : "Enter one of the codes you saved. Each works once."}
        </Text>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void verify(code);
        }}
        className="grid min-w-0 grid-cols-1 gap-4"
      >
        <div className="grid min-w-0 grid-cols-1 gap-2">
          {/* The title already says what to type into the cells. */}
          <Label htmlFor={id} className={kind === "app" ? "sr-only" : undefined}>{kind === "app" ? "Code" : "Backup code"}</Label>
          {kind === "app" ? (
            <InputOTP
              id={id}
              length={CODE_LENGTH}
              split={3}
              className="justify-self-center"
              value={code}
              onValueChange={change}
              onValueComplete={(next) => void verify(next)}
              disabled={loading}
              aria-invalid={invalid}
              aria-describedby={`${id}-error`}
            />
          ) : (
            <Input
              id={id}
              value={code}
              onChange={(event) => change(event.target.value)}
              autoComplete="off"
              placeholder="XXXX-XXXX"
              aria-invalid={invalid}
              aria-describedby={`${id}-error`}
              className="font-mono"
              required
            />
          )}
          <Text id={`${id}-error`} role="alert" size="sm" className="text-center text-danger empty:hidden">
            {error}
          </Text>
        </div>
        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={kind === "app" && code.length < CODE_LENGTH}
          className="mt-2 group w-full"
        >
Confirm
{/* The arrow moves a little when the mouse is over the button. */}
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"><path d="M3 8h10 M9 4l4 4-4 4" /></svg>)}
</Button>
      </form>

      <Button
        variant="ghost"
        size="sm"
        className="justify-self-center"
        onClick={() => {
          setKind(kind === "app" ? "backup" : "app");
          change("");
        }}
      >
        {kind === "app" ? "I have no access to the app" : "Use the app"}
      </Button>
    </Card>
  );
}
