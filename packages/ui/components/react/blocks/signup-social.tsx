"use client";

import SiApple from "@icons-pack/react-simple-icons/icons/SiApple";
import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ReactNode, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Separator } from "../separator";
import { Heading, Text } from "../typography";
import { Signup, type SignupProps } from "./signup";

export interface SignupProvider {
  id: string;
  title: string;
  icon?: ReactNode;
}

// Each service has its own rules for its logo: check them before you open your site to people.
const defaultProviders: SignupProvider[] = [
  { id: "google", title: "Google", icon: <SiGoogle aria-hidden /> },
  { id: "apple", title: "Apple", icon: <SiApple aria-hidden /> },
  { id: "github", title: "GitHub", icon: <SiGithub aria-hidden /> },
];

export interface SignupSocialProps extends Omit<SignupProps, "onGoogle"> {
  providers?: SignupProvider[];
  /** Send the user to the service here. Throw an Error to show its text above the buttons. */
  onProvider?: (id: string) => void | Promise<void>;
}

/** Buttons of other accounts first. The form with an email opens only for those who need it. */
export function SignupSocial({
  providers = defaultProviders,
  onProvider,
  onSignup,
  loginHref = "/login",
  termsHref,
  className,
  ...props
}: SignupSocialProps) {
  const [withEmail, setWithEmail] = useState(false);
  /** The service that is opening now. */
  const [opening, setOpening] = useState("");
  const [error, setError] = useState("");

  async function open(id: string) {
    setError("");
    setOpening(id);
    try {
      await onProvider?.(id);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setOpening("");
    }
  }

  if (withEmail) {
    return (
      <div className={twMerge("grid w-full max-w-sm justify-items-center gap-4", className)} {...props}>
        <Signup onSignup={onSignup} loginHref={loginHref} termsHref={termsHref} />
        <Button variant="ghost" size="sm" onClick={() => setWithEmail(false)}>
          Other ways to sign up
        </Button>
      </div>
    );
  }

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6 text-center", className)} {...props}>
      <div className="grid gap-1">
        <Heading>Create an account</Heading>
        <Text size="sm" muted>
          One click, and nothing to fill in.
        </Text>
      </div>

      <div className="grid gap-2">
        {error && <Alert variant="danger" title={error} className="mb-2 text-left" />}
        {providers.map(({ id, title, icon }) => (
          <Button
            key={id}
            variant="outline"
            size="lg"
            loading={opening === id}
            disabled={opening !== ""}
            onClick={() => void open(id)}
            className="w-full"
          >
            {opening !== id && icon}
            Continue with {title}
          </Button>
        ))}
        <Separator className="my-2">or</Separator>
        <Button
          size="lg"
          disabled={opening !== ""}
          onClick={() => setWithEmail(true)}
          className="w-full"
        >
          Use my email
        </Button>
      </div>

      <Text size="sm" muted>
        Already have an account?{" "}
        <a
          href={loginHref}
          className="rounded-(--jasro-radius-sm) font-medium text-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Sign in
        </a>
      </Text>
    </Card>
  );
}
