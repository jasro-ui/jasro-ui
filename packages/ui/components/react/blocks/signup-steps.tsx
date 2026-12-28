"use client";

import { type ComponentProps, useEffect, useId, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Progress } from "../progress";
import { RadioCard, RadioCards } from "../radio";
import { Heading, Text } from "../typography";

const PASSWORD_LENGTH = 8;

const steps = [
  { title: "Create an account", text: "Start with your email." },
  { title: "What is your name?", text: "Your team will see it." },
  { title: "What brings you here?", text: "We will set things up for you." },
];

const goals = [
  { value: "work", title: "Work", text: "Projects with my team" },
  { value: "study", title: "Study", text: "Courses and homework" },
  { value: "personal", title: "Personal", text: "Plans of my own" },
];

const empty = { email: "", password: "", name: "", goal: goals[0]!.value };

export interface SignupStepsProps extends Omit<ComponentProps<"div">, "children"> {
  /** Runs after the last step. Throw an Error to show its text above the fields. */
  onSignup?: (data: typeof empty) => void | Promise<void>;
  loginHref?: string;
}

/** A long form in short steps. Going back keeps everything that was filled in. */
export function SignupSteps({
  onSignup,
  loginHref = "/login",
  className,
  ...props
}: SignupStepsProps) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);
  const [step, setStep] = useState(0);
  const [data, setData] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isLast = step === steps.length - 1;

  // The cursor goes to the first field of the new step, but not when the page opens.
  useEffect(() => {
    if (!moved.current) return;
    form.current?.querySelector<HTMLInputElement>("input:checked, input:not([type=radio])")?.focus();
  }, [step]);

  /** What is on the screen now, together with the other steps. */
  const collect = () => ({
    ...data,
    ...(Object.fromEntries(new FormData(form.current!)) as Partial<typeof empty>),
  });

  function goTo(next: number) {
    moved.current = true;
    setData(collect());
    setError("");
    setStep(next);
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    if (!isLast) return goTo(step + 1);
    setError("");
    setLoading(true);
    try {
      await onSignup?.(collect());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <Progress
        value={((step + 1) / steps.length) * 100}
        label={`Step ${step + 1} of ${steps.length}`}
      />
      <div className="grid gap-1">
        <Heading>{steps[step]!.title}</Heading>
        <Text size="sm" muted>
          {steps[step]!.text}
        </Text>
      </div>

      <form ref={form} onSubmit={onSubmit} className="grid gap-4">
        {error && <Alert variant="danger" title={error} />}
        {step === 0 && (
          <>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                defaultValue={data.email}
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
                defaultValue={data.password}
                required
              />
              <Text id={`${id}-hint`} size="xs" muted>
                At least {PASSWORD_LENGTH} characters.
              </Text>
            </div>
          </>
        )}
        {step === 1 && (
          <div className="grid gap-2">
            <Label htmlFor={`${id}-name`}>Name</Label>
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              defaultValue={data.name}
              required
            />
          </div>
        )}
        {step === 2 && (
          <RadioCards name="goal" aria-label={steps[2]!.title}>
            {goals.map(({ value, title, text }) => (
              <RadioCard key={value} value={value} defaultChecked={value === data.goal}>
                <span className="font-medium">{title}</span>
                <span className="mt-0.5 block text-muted">{text}</span>
              </RadioCard>
            ))}
          </RadioCards>
        )}
        <div className="flex gap-2">
          {step > 0 && (
            <Button variant="outline" size="lg" disabled={loading} onClick={() => goTo(step - 1)}>
              Back
            </Button>
          )}
          <Button type="submit" size="lg" loading={loading} className="flex-1">
            {isLast ? "Finish" : "Next"}
          </Button>
        </div>
      </form>

      {step === 0 && (
        <Text size="sm" muted className="text-center">
          Already have an account?{" "}
          <a
            href={loginHref}
            className="rounded-(--jasro-radius-sm) font-medium text-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Sign in
          </a>
        </Text>
      )}
    </Card>
  );
}
