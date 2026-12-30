"use client";

import SiApple from "@icons-pack/react-simple-icons/icons/SiApple";
import SiGithub from "@icons-pack/react-simple-icons/icons/SiGithub";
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

// Each service has its own rules for its logo: check them before you open your site to people.
const providers = [
  { id: "google", title: "Google", icon: <SiGoogle aria-hidden /> },
  { id: "apple", title: "Apple", icon: <SiApple aria-hidden /> },
  { id: "github", title: "GitHub", icon: <SiGithub aria-hidden /> },
];

export interface Signup06Props extends Omit<ComponentProps<"div">, "children"> {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
  /** Send the data to your server here. Throw an Error to show its text above the fields. */
  onSignup?: (data: { name: string; email: string; password: string }) => void | Promise<void>;
  /** Send the user to the service here. Its id is "google", "apple" or "github". */
  onProvider?: (id: string) => void | Promise<void>;
  loginHref?: string;
  termsHref?: string;
}

/** The form and a picture in one card. When there is little room, only the form. */
export function Signup06({
  image,
  onSignup,
  onProvider,
  loginHref = "/login",
  termsHref = "/terms",
  className,
  ...props
}: Signup06Props) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  /** The service that is opening now. */
  const [opening, setOpening] = useState("");
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("repeat")) {
      setError("The passwords are different.");
      return;
    }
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

  async function open(provider: string) {
    setError("");
    setOpening(provider);
    try {
      await onProvider?.(provider);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setOpening("");
    }
  }

  return (
    <div
      className={twMerge("@container grid w-full max-w-sm grid-cols-1 gap-4 md:max-w-4xl", className)}
      {...props}
    >
      <Card className="mx-auto w-full max-w-sm overflow-hidden p-0 @3xl:max-w-none">
        <div className="grid @3xl:min-h-140 @3xl:grid-cols-2">
          <div className="relative hidden bg-surface @3xl:block">
            <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="grid content-center gap-6 p-6 @3xl:p-8">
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
                <Input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
              <div className="grid gap-2">
                <div className="grid gap-4 @md:grid-cols-2">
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
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor={`${id}-repeat`}>Repeat it</Label>
                    <PasswordInput
                      id={`${id}-repeat`}
                      name="repeat"
                      autoComplete="new-password"
                      required
                    />
                  </div>
                </div>
                <Text id={`${id}-hint`} size="xs" muted>
                  At least {PASSWORD_LENGTH} characters.
                </Text>
              </div>
              <Button type="submit" size="lg" loading={loading} disabled={opening !== ""} className="mt-2 group w-full">
                Sign up
                {!loading && <Arrow />}
              </Button>
            </form>

            <Separator>or sign up with</Separator>
            <div className="grid grid-cols-3 gap-2">
              {providers.map(({ id: provider, title, icon }) => (
                <Button
                  key={provider}
                  variant="outline"
                  size="lg"
                  aria-label={title}
                  loading={opening === provider}
                  disabled={loading || opening !== ""}
                  onClick={() => void open(provider)}
                >
                  {opening !== provider && icon}
                </Button>
              ))}
            </div>

            <Text size="sm" muted className="text-center">
              Already have an account?{" "}
              <TextLink href={loginHref} >
                Sign in
              </TextLink>
            </Text>
          </div>
        </div>
      </Card>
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
