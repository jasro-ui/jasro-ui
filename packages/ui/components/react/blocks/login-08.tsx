"use client";

import SiApple from "@icons-pack/react-simple-icons/icons/SiApple";
import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Input } from "../input";
import { Label } from "../label";
import { Separator } from "../separator";
import { Heading, Text, TextLink } from "../typography";
import { Arrow } from "./login-08/arrow";
import { LetterSent } from "./login-08/letter-sent";
import { Mark } from "./login-08/mark";
import { Service } from "./login-08/service";

export interface Login08Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send a letter with a link to this email. Throw an Error to show its text above the field. */
  onEmail?: (email: string) => void | Promise<void>;
  /** Without it the Google button is not shown. */
  onGoogle?: () => void;
  /** Without it the Apple button is not shown. */
  onApple?: () => void;
  signupHref?: string;
  termsHref?: string;
}

/** Signing in with an email only: the link comes in a letter, no password is needed. */
export function Login08({
  onEmail,
  onGoogle,
  onApple,
  signupHref = "/signup",
  termsHref = "/terms",
  className,
  ...props
}: Login08Props) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onEmail?.(email);
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const root = twMerge("grid w-full max-w-sm grid-cols-1 gap-6", className);

  if (sent) {
    return (
      <div className={root} {...props}>
        <LetterSent email={email} onBack={() => setSent(false)} />
      </div>
    );
  }

  return (
    <div className={root} {...props}>
      <div className="grid justify-items-center gap-1 text-center">
        {/* Put your logo here. */}
        <Mark path="M8 1.75 14.25 8 8 14.25 1.75 8Z M8 5.25 10.75 8 8 10.75 5.25 8Z" />
        <Heading>Welcome to Acme</Heading>
        <Text size="sm" muted>
          No account yet?{" "}
          <TextLink href={signupHref} >
            Sign up
          </TextLink>
        </Text>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        <div className="grid gap-2">
          <Label htmlFor={id}>Email</Label>
          <Input
            id={id}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
          Continue
          {!loading && <Arrow />}
        </Button>
      </form>

      {(onGoogle || onApple) && (
        <>
          <Separator>or</Separator>
          <div className="flex flex-wrap gap-2">
            {onGoogle && (
              <Service title="Google" icon={<SiGoogle aria-hidden />} onClick={onGoogle} />
            )}
            {onApple && <Service title="Apple" icon={<SiApple aria-hidden />} onClick={onApple} />}
          </div>
        </>
      )}

      <Text size="xs" muted className="text-center">
        By continuing you accept the{" "}
        <TextLink href={termsHref} >
          terms
        </TextLink>
        .
      </Text>
    </div>
  );
}
