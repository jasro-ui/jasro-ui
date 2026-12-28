"use client";

import SiApple from "@icons-pack/react-simple-icons/icons/SiApple";
import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, type ReactNode, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { Separator } from "../separator";
import { Heading, Text } from "../typography";

export interface Provider {
  id: string;
  title: string;
  icon?: ReactNode;
}

// Each service has its own rules for its logo: check them before you open your site to people.
const defaultProviders: Provider[] = [
  { id: "google", title: "Google", icon: <SiGoogle aria-hidden /> },
  { id: "apple", title: "Apple", icon: <SiApple aria-hidden /> },
  { id: "github", title: "GitHub", icon: <SiGithub aria-hidden /> },
];

export interface LoginSocialProps extends Omit<ComponentProps<"div">, "children"> {
  providers?: Provider[];
  /** Send the user to the service here. Throw an Error to show its text above the buttons. */
  onProvider?: (id: string) => void | Promise<void>;
  /** The page with an email and a password. Without it there is no such button. */
  emailHref?: string;
  termsHref?: string;
}

/** Signing in with another account, without any fields. */
export function LoginSocial({
  providers = defaultProviders,
  onProvider,
  emailHref,
  termsHref = "/terms",
  className,
  ...props
}: LoginSocialProps) {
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

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6 text-center", className)} {...props}>
      <div className="grid gap-1">
        <Heading>Welcome</Heading>
        <Text size="sm" muted>
          Sign in with an account you already have.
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
        {emailHref && (
          <>
            <Separator className="my-2">or</Separator>
            <a
              href={emailHref}
              className={buttonClass({ variant: "ghost", size: "lg", className: "w-full" })}
            >
              Use email and password
            </a>
          </>
        )}
      </div>

      <Text size="xs" muted>
        By signing in you accept the{" "}
        <a
          href={termsHref}
          className="rounded-(--jasro-radius-sm) font-medium text-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          terms
        </a>
        .
      </Text>
    </Card>
  );
}
