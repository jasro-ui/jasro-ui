"use client";

import SiApple from "@icons-pack/react-simple-icons/icons/SiApple";
import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input } from "../input";
import { Label } from "../label";
import { Separator } from "../separator";
import { Heading, Text, TextLink } from "../typography";


export interface Signup07Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send a letter with a link to this email. Throw an Error to show its text above the field. */
  onEmail?: (email: string) => void | Promise<void>;
  /** Without it the Google button is not shown. */
  onGoogle?: () => void;
  /** Without it the Apple button is not shown. */
  onApple?: () => void;
  loginHref?: string;
  termsHref?: string;
}

/** Creating an account with an email only: the link comes in a letter, no password is needed. */
export function Signup07({
  onEmail,
  onGoogle,
  onApple,
  loginHref = "/login",
  termsHref = "/terms",
  className,
  ...props
}: Signup07Props) {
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
        <div role="status" className="grid grid-cols-1 justify-items-center gap-1 text-center">
          <Mark path="M1.75 6.5 8 2l6.25 4.5v6a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1z M2 6.75l6 4 6-4" />
          <Heading>Check your email</Heading>
          <Text size="sm" muted>
            We sent a link to{" "}
            <span className="inline-block max-w-full font-medium wrap-anywhere text-fg">{email}</span>
            . Open it to finish.
          </Text>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setSent(false)} className="justify-self-center">
          Use another email
        </Button>
      </div>
    );
  }

  return (
    <div className={root} {...props}>
      <div className="grid justify-items-center gap-1 text-center">
        {/* Put your logo here. */}
        <Mark path="M8 1.75 14.25 8 8 14.25 1.75 8Z M8 5.25 10.75 8 8 10.75 5.25 8Z" />
        <Heading>Join Acme</Heading>
        <Text size="sm" muted>
          Already have an account?{" "}
          <TextLink href={loginHref} >
            Sign in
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
          <Label className="flex items-start gap-2 font-normal text-muted">
            <Checkbox name="terms" required />
            <span>
              I accept the{" "}
              <TextLink href={termsHref} >
                terms
              </TextLink>
              .
            </span>
          </Label>
        <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
          Create an account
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

    </div>
  );
}

/** Two buttons share one line. A button alone takes the whole of it. */
function Service({
  title,
  icon,
  onClick,
}: {
  title: string;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <Button variant="outline" size="lg" onClick={onClick} className="flex-1">
      {icon}
      {title}
    </Button>
  );
}

function Mark({ path }: { path: string }) {
  return (
    <span className="mb-3 grid size-11 place-items-center rounded-(--jasro-radius-lg) border border-line bg-soft">
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-5"
      >
        <path d={path} />
      </svg>
    </span>
  );
}

/** The arrow moves a little when the mouse is over the button. */
function Arrow() {
  return (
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
  );
}
