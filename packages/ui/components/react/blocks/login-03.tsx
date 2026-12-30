"use client";

import SiGoogle from "@icons-pack/react-simple-icons/icons/SiGoogle";
import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Avatar, AvatarGroup } from "../avatar";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Separator } from "../separator";
import { Heading, Text, TextLink } from "../typography";
import { Card } from "../card";


export interface Login03Props extends Omit<ComponentProps<"div">, "children"> {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
  /** The people in the lower panel. Without them the panel is not shown. */
  people?: { name: string; src?: string }[];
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
        <div className="@container relative hidden overflow-hidden rounded-(--jasro-radius-xl) bg-surface @3xl:block">
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
          <div aria-hidden="true" className="absolute inset-x-0 top-[16%] select-none">
            <p className="text-center text-[30cqw] leading-none font-bold tracking-tighter text-white">
              Hello
            </p>
            {/* A piece of glass: it blurs the part of the word behind it. */}
            <div className="absolute top-[45%] left-1/2 size-[42cqw] -translate-x-1/4 rounded-full border border-white/40 bg-linear-to-br from-white/45 via-white/5 to-white/25 shadow-2xl backdrop-blur-lg" />
          </div>
          <div className="absolute inset-x-0 bottom-0 grid gap-2 bg-linear-to-t from-black/60 to-transparent p-8 pt-24">
            <Heading level={2} className="text-white">
              All your work in one place
            </Heading>
            <Text size="sm" className="max-w-sm text-white/85">
              Tasks, files and messages of the team are here. Start from where you stopped.
            </Text>
          </div>
        </div>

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

          {people.length > 0 && (
            <Card className="flex items-center gap-4 px-5 py-4">
              <AvatarGroup className="*:ring-surface">
                {people.map(({ name, src }) => (
                  <Avatar key={name} name={name} src={src} size="lg" />
                ))}
              </AvatarGroup>
              <div>
                <Text size="sm" className="font-medium">
                  Your team is already here
                </Text>
                <Text size="xs" muted>
                  Sign in and join them.
                </Text>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

/** A field with an icon on the left. */
function Field({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <Icon className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted">
        {icon}
      </Icon>
    </div>
  );
}

function Icon({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}
