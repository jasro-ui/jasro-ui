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

export interface VerifyCodeAppProps extends Omit<ComponentProps<"div">, "children"> {
  /** Check the code here. Throw an Error to show its text under the field. */
  onVerify?: (code: string, kind: "app" | "backup") => void | Promise<void>;
}

/** The second step of signing in: a code from an authenticator app, or a backup code without it. */
export function VerifyCodeApp({ onVerify, className, ...props }: VerifyCodeAppProps) {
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
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div className="grid gap-1">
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
        className="grid min-w-0 gap-4"
      >
        <div className="grid min-w-0 gap-2">
          <Label htmlFor={id}>{kind === "app" ? "Code" : "Backup code"}</Label>
          {kind === "app" ? (
            <InputOTP
              id={id}
              length={CODE_LENGTH}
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
          <p id={`${id}-error`} role="alert" className="text-sm text-danger empty:hidden">
            {error}
          </p>
        </div>
        <Button
          type="submit"
          size="lg"
          loading={loading}
          disabled={kind === "app" && code.length < CODE_LENGTH}
          className="w-full"
        >
          Confirm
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
