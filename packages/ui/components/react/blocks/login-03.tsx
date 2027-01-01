"use client";

import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Separator } from "../separator";
import { Heading, Text, TextLink } from "../typography";
import { Card } from "../card";
import { Field } from "./login-03/field";
import { Icon } from "./login-03/icon";
import { PeoplePanel, type Person } from "./login-03/people-panel";
import { PicturePanel } from "./login-03/picture-panel";

export interface Login03Props extends Omit<ComponentProps<"div">, "children"> {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
  /** The people in the lower panel. Without them the panel is not shown. */
  people?: Person[];
  /** Send the data to your server here. Throw an Error to show its text above the fields. */
  onLogin?: (data: { email: string; password: string; remember: boolean }) => void | Promise<void>;
  /** Without it the Google button is not shown. */
  onGoogle?: () => void;
  forgotHref?: string;
  signupHref?: string;
}

/** Three panels: a picture with a big word, the form and the people who are already here. */
export function Login03({
  image,
  people = [],
  onLogin,
  onGoogle,
  forgotHref = "/forgot-password",
  signupHref = "/signup",
  className,
  ...props
}: Login03Props) {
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
        remember: data.has("remember"),
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("@container grid min-h-dvh w-full bg-bg", className)} {...props}>
      <div className="grid gap-3 p-3 @3xl:grid-cols-2">
        <PicturePanel image={image} />

        <div className="grid grid-rows-[1fr_auto] gap-3">
          <Card className="grid place-items-center px-4 py-10 @3xl:px-8">
            <div className="grid w-full max-w-sm gap-6">
              <div className="grid gap-1">
                {/* Put your logo here. */}
                <span className="mb-4 grid size-11 place-items-center rounded-(--jasro-radius-lg) border border-line bg-bg">
                  <Icon className="size-5">
                    <path d="M8 1.75 14.25 8 8 14.25 1.75 8Z M8 5.25 10.75 8 8 10.75 5.25 8Z" />
                  </Icon>
                </span>
                <Heading level={1} size={2}>
                  Welcome back
                </Heading>
                <Text size="sm" muted>
                  Sign in to your account.
                </Text>
              </div>

              <form onSubmit={onSubmit} className="grid gap-4">
                {error && <Alert variant="danger" title={error} />}
                <div className="grid gap-2">
                  <Label htmlFor={`${id}-email`}>Email</Label>
                  <Field
                    icon={
                      <path d="M2.75 3.5h10.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Z M2 4.5l6 4.25 6-4.25" />
                    }
                  >
                    <Input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="h-10 pl-9"
                      required
                    />
                  </Field>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor={`${id}-password`}>Password</Label>
                  <Field
                    icon={
                      <path d="M4 7h8a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z M5 7V5a3 3 0 0 1 6 0v2" />
                    }
                  >
                    <PasswordInput
                      id={`${id}-password`}
                      name="password"
                      autoComplete="current-password"
                      placeholder="Your password"
                      className="h-10 pl-9"
                      required
                    />
                  </Field>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label className="flex items-center gap-2 font-normal">
                    <Checkbox name="remember" />
                    Remember me
                  </Label>
                  <TextLink href={forgotHref} className="text-sm">
                    Forgot the password?
                  </TextLink>
                </div>
                <Button type="submit" size="lg" loading={loading} className="mt-2 group h-10 w-full">
                  Sign in
                  {/* The arrow moves a little when the mouse is over the button. */}
                  {!loading && (
                    <Icon className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none">
                      <path d="M3 8h10 M9 4l4 4-4 4" strokeWidth="1.5" />
                    </Icon>
                  )}
                </Button>
              </form>

              {onGoogle && (
                <>
                  <Separator>or</Separator>
                  <Button variant="outline" size="lg" onClick={onGoogle} className="h-10 w-full">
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
            </div>
          </Card>

          {people.length > 0 && <PeoplePanel people={people} />}
        </div>
      </div>
    </div>
  );
}
