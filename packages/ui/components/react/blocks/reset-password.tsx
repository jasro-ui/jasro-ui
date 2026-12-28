"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { PasswordInput } from "../input";
import { Label } from "../label";
import { Heading, Text } from "../typography";

const PASSWORD_LENGTH = 8;

export interface ResetPasswordProps extends Omit<ComponentProps<"div">, "children"> {
  /** Save the new password here. Throw an Error to show its text above the fields. */
  onSave?: (password: string) => void | Promise<void>;
  loginHref?: string;
}

/** The page that the link from the letter opens. */
export function ResetPassword({
  onSave,
  loginHref = "/login",
  className,
  ...props
}: ResetPasswordProps) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [different, setDifferent] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const password = String(data.get("password"));
    setError("");
    if (password !== data.get("repeat")) {
      setDifferent(true);
      form.querySelector<HTMLInputElement>("[name=repeat]")?.focus();
      return;
    }
    setLoading(true);
    try {
      await onSave?.(password);
      setDone(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div role="status" className="grid gap-1">
        <Heading>{done ? "Password changed" : "New password"}</Heading>
        <Text size="sm" muted>
          {done ? "Now sign in with the new one." : `At least ${PASSWORD_LENGTH} characters.`}
        </Text>
      </div>

      {done ? (
        <a href={loginHref} className={buttonClass({ size: "lg", className: "w-full" })}>
          Sign in
        </a>
      ) : (
        <form onSubmit={onSubmit} onChange={() => setDifferent(false)} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid gap-2">
            <Label htmlFor={`${id}-password`}>Password</Label>
            <PasswordInput
              id={`${id}-password`}
              name="password"
              autoComplete="new-password"
              minLength={PASSWORD_LENGTH}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-repeat`}>Repeat it</Label>
            <PasswordInput
              id={`${id}-repeat`}
              name="repeat"
              autoComplete="new-password"
              aria-invalid={different || undefined}
              aria-describedby={different ? `${id}-error` : undefined}
              required
            />
            {different && (
              <p id={`${id}-error`} role="alert" className="text-sm text-danger">
                The passwords are different.
              </p>
            )}
          </div>
          <Button type="submit" size="lg" loading={loading} className="w-full">
            Save
          </Button>
        </form>
      )}
    </Card>
  );
}
