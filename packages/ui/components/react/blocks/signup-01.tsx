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


const PASSWORD_LENGTH = 8;

export interface Signup01Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send the data to your server here. Throw an Error to show its text above the fields. */
  onSignup?: (data: { name: string; email: string; password: string }) => void | Promise<void>;
  /** Without it the Google button is not shown. */
  onGoogle?: () => void;
  loginHref?: string;
  termsHref?: string;
}

export function Signup01({
  onSignup,
  onGoogle,
  loginHref = "/login",
  termsHref = "/terms",
  className,
  ...props
}: Signup01Props) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      await onSignup?.({
        name: String(data.get("name")),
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
        <Heading>Create an account</Heading>
        <Text size="sm" muted>
          It takes less than a minute.
        </Text>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        <div className="grid gap-2">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input id={`${id}-name`} name="name" autoComplete="name" required />
        </div>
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
          <Label htmlFor={`${id}-password`}>Password</Label>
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
        <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
          Sign up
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
        <Text size="xs" muted className="text-center">
          By signing up you accept the{" "}
          <TextLink href={termsHref} >
            terms
          </TextLink>
          .
        </Text>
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
        Already have an account?{" "}
        <TextLink href={loginHref} >
          Sign in
        </TextLink>
      </Text>
    </Card>
  );
}
