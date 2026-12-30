"use client";

import { type ComponentProps, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Card } from "../card";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { RadioCard, RadioCards } from "../radio";
import { Heading, Text, TextLink } from "../typography";

const PASSWORD_LENGTH = 8;
const STEPS = 3;

const goals = [
  {
    value: "work",
    title: "Work",
    text: "Projects with my team",
    icon: "M2.75 5.25h10.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z M5.5 5.25v-1.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5 M1.75 8.75h12.5",
  },
  {
    value: "study",
    title: "Study",
    text: "Courses and homework",
    icon: "M8 3 1.5 6 8 9l6.5-3L8 3Z M4 7.25v3.5c1 1 2.4 1.5 4 1.5s3-.5 4-1.5v-3.5 M14.5 6v4",
  },
  {
    value: "personal",
    title: "Personal",
    text: "Plans of my own",
    icon: "M8 7.75a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5Z M2.75 13.75c.5-2.4 2.6-3.75 5.25-3.75s4.75 1.35 5.25 3.75",
  },
];

export interface Signup04Data {
  name: string;
  email: string;
  password: string;
  workspace: string;
  goal: string;
}

export interface Signup04Props extends Omit<ComponentProps<"div">, "children"> {
  /** Runs after the last step. Throw an Error to show its text above the fields. */
  onSignup?: (data: Signup04Data) => void | Promise<void>;
  loginHref?: string;
}

/** A long form in short steps. Going back keeps everything that was filled in. */
export function Signup04({ onSignup, loginHref = "/login", className, ...props }: Signup04Props) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const filled = useRef<Partial<Signup04Data>>({});
  const moved = useRef(false);
  const [step, setStep] = useState(0);
  const [workspace, setWorkspace] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLast = step === STEPS - 1;

  // The cursor goes to the first field of the new step, but not when the page opens.
  useEffect(() => {
    if (!moved.current) return;
    form.current
      ?.querySelector<HTMLInputElement>(
        "fieldset:enabled input:checked, fieldset:enabled input:not([type=radio])",
      )
      ?.focus();
  }, [step]);

  function goTo(next: number) {
    moved.current = true;
    setError("");
    setStep(next);
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    // The fields of the other steps are off, so the browser gives only what is on the screen.
    Object.assign(filled.current, Object.fromEntries(new FormData(event.currentTarget)));
    if (!isLast) return goTo(step + 1);
    setError("");
    setLoading(true);
    try {
      await onSignup?.(filled.current as Signup04Data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm grid-cols-1 gap-6 p-6", className)} {...props}>
      <div className="flex justify-center gap-1.5">
        <span className="sr-only">
          Step {step + 1} of {STEPS}
        </span>
        {Array.from({ length: STEPS }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            data-done={index <= step}
            className="h-1 w-8 rounded-full bg-strong transition-colors duration-(--jasro-speed) data-[done=true]:bg-primary"
          />
        ))}
      </div>

      <form ref={form} onSubmit={onSubmit} className="grid grid-cols-1 gap-4">
        {error && <Alert variant="danger" title={error} />}
        {/* The steps lie in one cell, so the card is always as high as the highest of them. */}
        <div className="grid grid-cols-1">
          <Step
            index={0}
            current={step}
            title="Create an account"
            text="It takes three short steps."
          >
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
          </Step>

          <Step
            index={1}
            current={step}
            title="Name your workspace"
            text="The place for you and your team."
          >
            <div className="grid gap-2">
              <Label htmlFor={`${id}-workspace`}>Workspace</Label>
              <Input
                id={`${id}-workspace`}
                name="workspace"
                autoComplete="organization"
                placeholder="Acme"
                value={workspace}
                onChange={(event) => setWorkspace(event.target.value)}
                required
              />
            </div>
            {/* How the workspace will look in the menu. */}
            <div
              aria-hidden="true"
              className="flex items-center gap-3 rounded-(--jasro-radius) border border-dashed border-line p-3"
            >
              <Avatar
                name={workspace.trim() || "Acme"}
                size="lg"
                className="rounded-(--jasro-radius)"
              />
              <div className="min-w-0">
                <Text size="sm" className="truncate font-medium">
                  {workspace.trim() || "Acme"}
                </Text>
                <Text size="xs" muted>
                  1 member
                </Text>
              </div>
            </div>
          </Step>

          <Step
            index={2}
            current={step}
            title="What brings you here?"
            text="We will set things up for you."
          >
            <RadioCards name="goal" aria-label="What brings you here?" className="gap-2">
              {goals.map(({ value, title, text, icon }) => (
                <RadioCard
                  key={value}
                  value={value}
                  defaultChecked={value === goals[0]!.value}
                  className="items-center p-3"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-(--jasro-radius) bg-soft">
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="size-4"
                      >
                        <path d={icon} />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium">{title}</span>
                      <span className="block text-xs text-muted">{text}</span>
                    </span>
                  </span>
                </RadioCard>
              ))}
            </RadioCards>
          </Step>
        </div>

        <div className="mt-2 flex gap-2">
          {step > 0 && (
            <Button variant="outline" size="lg" disabled={loading} onClick={() => goTo(step - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" size="lg" loading={loading} className="group flex-1">
            {isLast ? "Finish" : "Next"}
            {/* The arrow moves a little when the mouse is over the button. */}
            {!isLast && (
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
        </div>
      </form>

      <Text size="sm" muted className="text-center">
        {step === 0 ? (
          <>
            Already have an account?{" "}
            <TextLink
              href={loginHref}
              
            >
              Sign in
            </TextLink>
          </>
        ) : (
          "You can change it later."
        )}
      </Text>
    </Card>
  );
}

interface StepProps {
  index: number;
  current: number;
  title: string;
  text: string;
  children: ReactNode;
}

/** One step. The others keep their place and what was typed, but nobody can see or reach them. */
function Step({ index, current, title, text, children }: StepProps) {
  const id = useId();

  return (
    <fieldset
      disabled={index !== current}
      aria-labelledby={id}
      data-side={index < current ? "left" : index > current ? "right" : undefined}
      className="col-start-1 row-start-1 grid min-w-0 grid-cols-1 content-start gap-6 transition duration-(--jasro-speed) data-[side=left]:invisible data-[side=left]:-translate-x-4 data-[side=left]:opacity-0 data-[side=right]:invisible data-[side=right]:translate-x-4 data-[side=right]:opacity-0 motion-reduce:transition-none"
    >
      <div className="grid gap-1 text-center">
        <Heading id={id}>{title}</Heading>
        <Text size="sm" muted>
          {text}
        </Text>
      </div>
      <div className="grid grid-cols-1 gap-4">{children}</div>
    </fieldset>
  );
}
