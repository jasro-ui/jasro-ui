"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Select, SelectItem } from "../select";
import { Heading, Text } from "../typography";

const PASSWORD_LENGTH = 8;

// An example: write what your own product gives to a company.
const benefits = [
  { title: "Everyone in one place", text: "Invite the whole team by a link." },
  { title: "Access under control", text: "Decide who sees what." },
  { title: "One bill", text: "Pay once a month for everybody." },
];

const sizes = ["1–10", "11–50", "51–200", "More than 200"];

export interface CompanySignup {
  company: string;
  size: string;
  name: string;
  email: string;
  password: string;
}

export interface SignupCompanyProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send the data to your server here. Throw an Error to show its text above the fields. */
  onSignup?: (data: CompanySignup) => void | Promise<void>;
  loginHref?: string;
}

/** For products that companies buy: the reasons on the left, the form on the right. */
export function SignupCompany({
  onSignup,
  loginHref = "/login",
  className,
  ...props
}: SignupCompanyProps) {
  const id = useId();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "");
    setError("");
    setLoading(true);
    try {
      await onSignup?.({
        company: read("company"),
        size: read("size"),
        name: read("name"),
        email: read("email"),
        password: read("password"),
      });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("@container w-full max-w-4xl", className)} {...props}>
      <div className="grid items-center gap-8 @3xl:grid-cols-2 @3xl:gap-12">
        <div className="grid gap-6">
          <Heading size={1} className="text-3xl/10 @3xl:text-4xl/11">
            Bring your team
          </Heading>
          <ul className="grid gap-4">
            {benefits.map(({ title, text }) => (
              <li key={title} className="flex gap-3">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-muted"
                >
                  <path
                    d="m3.5 8.5 3 3 6-7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div>
                  <Text size="sm" className="font-medium">
                    {title}
                  </Text>
                  <Text size="sm" muted>
                    {text}
                  </Text>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Card className="grid gap-6 p-6">
          <form onSubmit={onSubmit} className="grid gap-4 @md:grid-cols-2">
            {error && <Alert variant="danger" title={error} className="@md:col-span-2" />}
            <div className="grid content-start gap-2">
              <Label htmlFor={`${id}-company`}>Company</Label>
              <Input
                id={`${id}-company`}
                name="company"
                autoComplete="organization"
                required
              />
            </div>
            <div className="grid content-start gap-2">
              <Label htmlFor={`${id}-size`}>People</Label>
              <Select id={`${id}-size`} name="size" placeholder="How many" required>
                {sizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <div className="grid gap-2 @md:col-span-2">
              <Label htmlFor={`${id}-name`}>Your name</Label>
              <Input id={`${id}-name`} name="name" autoComplete="name" required />
            </div>
            <div className="grid gap-2 @md:col-span-2">
              <Label htmlFor={`${id}-email`}>Work email</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
            </div>
            <div className="grid gap-2 @md:col-span-2">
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
            <Button type="submit" size="lg" loading={loading} className="@md:col-span-2">
              Create the company
            </Button>
          </form>
          <Text size="sm" muted className="text-center">
            Already have an account?{" "}
            <a
              href={loginHref}
              className="rounded-(--jasro-radius-sm) font-medium text-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Sign in
            </a>
          </Text>
        </Card>
      </div>
    </div>
  );
}
