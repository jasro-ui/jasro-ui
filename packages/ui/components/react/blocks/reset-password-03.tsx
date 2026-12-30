"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { PasswordInput } from "../input";
import { Label } from "../label";
import { Heading, Text } from "../typography";

// Your own rules go here. Keep the same ones on the server.
const rules = [
  { title: "At least 8 characters", test: (text: string) => text.length >= 8 },
  { title: "A letter and a digit", test: (text: string) => /\p{L}/u.test(text) && /\d/.test(text) },
  { title: "A capital letter", test: (text: string) => /\p{Lu}/u.test(text) },
];

export interface ResetPassword03Props extends Omit<ComponentProps<"div">, "children"> {
  /** Save the new password here. Throw an Error to show its text above the field. */
  onSave?: (password: string) => void | Promise<void>;
  loginHref?: string;
}

/** The rules are visible at once and get their marks while the user types. */
export function ResetPassword03({
  onSave,
  loginHref = "/login",
  className,
  ...props
}: ResetPassword03Props) {
  const id = useId();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const results = rules.map(({ title, test }) => ({ title, passed: test(password) }));
  const passed = results.filter((rule) => rule.passed).length;

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    setError("");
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
        <Heading>{done ? "Password changed" : "Choose a new password"}</Heading>
        <Text size="sm" muted>
          {done ? "Now sign in with the new one." : "Do not use one from another site."}
        </Text>
      </div>

      {done ? (
        <a href={loginHref} className={buttonClass({ size: "lg", className: "group w-full" })}>
          Sign in
{/* The arrow moves a little when the mouse is over the button. */}
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"><path d="M3 8h10 M9 4l4 4-4 4" /></svg>
        </a>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid gap-2">
            <Label htmlFor={id}>Password</Label>
            <PasswordInput
              id={id}
              autoComplete="new-password"
              aria-describedby={`${id}-rules`}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <div aria-hidden="true" className="mt-1 grid grid-cols-3 gap-1">
              {rules.map((rule, index) => (
                <span
                  key={rule.title}
                  className={twMerge(
                    "h-1 rounded-full bg-soft transition-colors duration-(--jasro-speed)",
                    index < passed && "bg-primary",
                  )}
                />
              ))}
            </div>
            <ul id={`${id}-rules`} className="mt-1 grid gap-1 text-sm">
              {results.map((rule) => (
                <li
                  key={rule.title}
                  className={twMerge(
                    "flex items-center gap-2 text-muted transition-colors duration-(--jasro-speed)",
                    rule.passed && "text-fg",
                  )}
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="size-4 shrink-0"
                  >
                    <path
                      d={rule.passed ? "m3.5 8.5 3 3 6-7" : "M8 8.01V8"}
                      stroke="currentColor"
                      strokeWidth={rule.passed ? 1.5 : 3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {rule.title}
                  {rule.passed && <span className="sr-only">: done</span>}
                </li>
              ))}
            </ul>
          </div>
          <Button
            type="submit"
            size="lg"
            loading={loading}
            disabled={passed < rules.length}
            className="mt-2 w-full"
          >
Save
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>)}
</Button>
        </form>
      )}
    </Card>
  );
}
