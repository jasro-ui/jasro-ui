"use client";

import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Separator } from "../separator";
import { Heading, Text, TextLink } from "../typography";


export interface Login01Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send the data to your server here. Throw an Error to show its text above the fields. */
  onLogin?: (data: { email: string; password: string }) => void | Promise<void>;
  /** Without it the Google button is not shown. */
  onGoogle?: () => void;
  forgotHref?: string;
  signupHref?: string;
}

export function Login01({
  onLogin,
  onGoogle,
  forgotHref = "/forgot-password",
  signupHref = "/signup",
  className,
  ...props
}: Login01Props) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      await onLogin?.({
        email: String(data.get("email")),
        password: String(data.get("password")),
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div className="grid gap-1 text-center">
        <Heading>Welcome back</Heading>
        <Text size="sm" muted>
          Sign in to your account.
        </Text>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        <div className="grid gap-2">
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor={`${id}-password`}>Password</Label>
            <TextLink href={forgotHref} className="text-sm font-normal text-muted">
              Forgot it?
            </TextLink>
          </div>
          <PasswordInput
            id={`${id}-password`}
            name="password"
            autoComplete="current-password"
            required
          />
        </div>
        <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
          Sign in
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

      <Text size="sm" muted className="text-center">
        No account yet?{" "}
        <TextLink href={signupHref} >
          Sign up
        </TextLink>
      </Text>
    </Card>
  );
}
