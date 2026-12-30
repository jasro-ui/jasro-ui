"use client";

import { type ComponentProps, useEffect, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Card } from "../card";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Heading, Text, TextLink } from "../typography";


export interface Login05Props extends Omit<ComponentProps<"div">, "children"> {
  /** Runs after the first step, for example to send a company to its own sign-in page. */
  onEmail?: (email: string) => void | Promise<void>;
  /** Send the data to your server here. Throw an Error to show its text above the field. */
  onLogin?: (data: { email: string; password: string }) => void | Promise<void>;
  forgotHref?: string;
  signupHref?: string;
}

/** One question at a time: first the email, then the password. */
export function Login05({
  onEmail,
  onLogin,
  forgotHref = "/forgot-password",
  signupHref = "/signup",
  className,
  ...props
}: Login05Props) {
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const moved = useRef(false);
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"email" | "password">("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // The cursor goes to the field of the new step, but does not jump there when the page opens.
  useEffect(() => {
    if (moved.current) field.current?.focus();
  }, [step]);

  function goTo(next: typeof step) {
    moved.current = true;
    setError("");
    setStep(next);
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    setError("");
    setLoading(true);
    try {
      if (step === "email") {
        await onEmail?.(email);
        goTo("password");
      } else {
        await onLogin?.({ email, password });
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div className="grid gap-1 text-center">
        <Heading>{step === "email" ? "Sign in" : "Enter your password"}</Heading>
        {step === "email" ? (
          <Text size="sm" muted>
            Start with your email.
          </Text>
        ) : (
          <div className="mt-2 flex items-center gap-2 rounded-(--jasro-radius) border border-line p-1.5 text-left text-sm">
            <Avatar name={email} size="xs" />
            <span className="min-w-0 flex-1 truncate">{email}</span>
            <Button variant="ghost" size="xs" onClick={() => goTo("email")}>
              Change
            </Button>
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="grid gap-6">
        {error && <Alert variant="danger" title={error} />}
        {step === "email" ? (
          <div className="grid gap-2">
            <Label htmlFor={`${id}-email`}>Email</Label>
            <Input
              ref={field}
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="username"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
        ) : (
          <div className="grid gap-2">
            {/* Password managers look for the email next to the password. */}
            <input type="email" autoComplete="username" value={email} readOnly hidden />
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={`${id}-password`}>Password</Label>
              <TextLink href={forgotHref} className="text-sm font-normal text-muted">
                Forgot it?
              </TextLink>
            </div>
            <PasswordInput
              ref={field}
              id={`${id}-password`}
              name="password"
              autoComplete="current-password"
              required
            />
          </div>
        )}
        <Button type="submit" size="lg" loading={loading} className="group w-full">
          {step === "email" ? "Next" : "Sign in"}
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

      <Text size="sm" muted className="text-center">
        No account yet?{" "}
        <TextLink href={signupHref} >
          Sign up
        </TextLink>
      </Text>
    </Card>
  );
}
