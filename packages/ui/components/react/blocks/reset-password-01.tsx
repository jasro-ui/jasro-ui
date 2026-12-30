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

export interface ResetPassword01Props extends Omit<ComponentProps<"div">, "children"> {
  /** Save the new password here. Throw an Error to show its text above the fields. */
  onSave?: (password: string) => void | Promise<void>;
  loginHref?: string;
}

/** The page that the link from the letter opens. */
export function ResetPassword01({
  onSave,
  loginHref = "/login",
  className,
  ...props
}: ResetPassword01Props) {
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
      <div role="status" className="grid gap-1 text-center">
        <Heading>{done ? "Password changed" : "New password"}</Heading>
        <Text size="sm" muted>
          {done ? "Now sign in with the new one." : `At least ${PASSWORD_LENGTH} characters.`}
        </Text>
      </div>

      {done ? (
        <a href={loginHref} className={buttonClass({ size: "lg", className: "group w-full" })}>
          Sign in
{/* The arrow moves a little when the mouse is over the button. */}
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"><path d="M3 8h10 M9 4l4 4-4 4" /></svg>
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
              <Text id={`${id}-error`} role="alert" size="sm" className="text-danger">
                The passwords are different.
              </Text>
            )}
          </div>
          <Button type="submit" size="lg" loading={loading} className="mt-2 w-full">
Save
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>)}
</Button>
        </form>
      )}
    </Card>
  );
}
