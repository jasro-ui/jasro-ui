"use client";

import { type ComponentProps, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { PasswordInput } from "../input";
import { Label } from "../label";
import { Heading, Text, TextLink } from "../typography";

const PASSWORD_LENGTH = 8;

export interface ResetPassword04Props extends Omit<ComponentProps<"div">, "children"> {
  /** Check the old password and save the new one here. Throw an Error to show its text. */
  onSave?: (data: { current: string; password: string }) => void | Promise<void>;
  forgotHref?: string;
}

/** For a user who is already signed in: the old password comes first. */
export function ResetPassword04({
  onSave,
  forgotHref = "/forgot-password",
  className,
  ...props
}: ResetPassword04Props) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      await onSave?.({
        current: String(data.get("current")),
        password: String(data.get("password")),
      });
      form.current?.reset();
      setSaved(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div className="grid gap-1 text-center">
        <Heading>Change the password</Heading>
        <Text size="sm" muted>
          You will stay signed in on this device.
        </Text>
      </div>

      <form ref={form} onSubmit={onSubmit} onChange={() => setSaved(false)} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        <div role="status" className="empty:hidden">
          {saved && <Alert title="The password is changed" />}
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={`${id}-current`}>Current password</Label>
            <TextLink
              href={forgotHref}
              className="text-sm text-muted font-normal"
            >
              Forgot it?
            </TextLink>
          </div>
          <PasswordInput
            id={`${id}-current`}
            name="current"
            autoComplete="current-password"
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-password`}>New password</Label>
          <PasswordInput
            id={`${id}-password`}
            name="password"
            autoComplete="new-password"
            minLength={PASSWORD_LENGTH}
            aria-describedby={`${id}-hint`}
            required
          />
          <Text id={`${id}-hint`} size="xs" muted>
            At least {PASSWORD_LENGTH} characters.
          </Text>
        </div>
        <Button type="submit" size="lg" loading={loading} className="mt-2 w-full">
Change
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>)}
</Button>
      </form>
    </Card>
  );
}
