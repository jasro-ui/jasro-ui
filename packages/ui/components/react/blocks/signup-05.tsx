"use client";

import { type ComponentProps, type ReactNode, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Select, SelectItem } from "../select";
import { Heading, Text, TextLink } from "../typography";

const PASSWORD_LENGTH = 8;

// An example: write what your own product gives to a company.
const benefits = [
  {
    title: "Everyone in one place",
    text: "Invite the whole team by a link.",
    icon: "M6 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z M1.75 13c.3-2.1 2-3.25 4.25-3.25S9.95 10.9 10.25 13 M10.5 3.2a2.25 2.25 0 0 1 0 4.1 M12 10c1.3.5 2.1 1.5 2.25 3",
  },
  {
    title: "Access under control",
    text: "Decide who sees what.",
    icon: "M4 7h8a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z M5 7V5a3 3 0 0 1 6 0v2",
  },
  {
    title: "One bill",
    text: "Pay once a month for everybody.",
    icon: "M3.5 2h9v12l-2.25-1.5L8 14l-2.25-1.5L3.5 14Z M6 5.5h4 M6 8.5h4",
  },
];

const sizes = ["1–10", "11–50", "51–200", "More than 200"];

export interface CompanySignup {
  company: string;
  size: string;
  name: string;
  email: string;
  password: string;
}

export interface Signup05Props extends Omit<ComponentProps<"div">, "children"> {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
  /** Send the data to your server here. Throw an Error to show its text above the fields. */
  onSignup?: (data: CompanySignup) => void | Promise<void>;
  loginHref?: string;
}

/** For products that companies buy: the reasons on a picture and the form next to them. */
export function Signup05({
  image,
  onSignup,
  loginHref = "/login",
  className,
  ...props
}: Signup05Props) {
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
    <div className={twMerge("@container min-h-dvh w-full bg-bg", className)} {...props}>
      <div className="grid min-h-[inherit] @3xl:grid-cols-2">
        <div className="relative m-3 hidden overflow-hidden rounded-(--jasro-radius-xl) bg-surface @3xl:block">
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 grid gap-8 bg-linear-to-t from-black/60 to-transparent p-10 pt-24 text-white">
            <Heading level={2} size={1} className="text-4xl/11 text-white">
              Bring your team
            </Heading>
            <Benefits />
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-12 @3xl:px-8">
          <div className="grid w-full max-w-sm grid-cols-1 gap-6">
            <div className="grid gap-1 text-center">
              <Heading level={1} size={2}>
                Create your company
              </Heading>
              <Text size="sm" muted>
                You will invite the others later.
              </Text>
            </div>

            <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6">
              {error && <Alert variant="danger" title={error} />}
              <Part title="Company">
                <div className="grid gap-4 @md:grid-cols-2">
                  <div className="grid content-start gap-2">
                    <Label htmlFor={`${id}-company`}>Name</Label>
                    <Input
                      id={`${id}-company`}
                      name="company"
                      autoComplete="organization"
                      placeholder="Acme"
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
                </div>
              </Part>

              <Part title="You">
                <div className="grid gap-2">
                  <Label htmlFor={`${id}-name`}>Your name</Label>
                  <Input id={`${id}-name`} name="name" autoComplete="name" required />
                </div>
                <div className="grid gap-2">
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
              </Part>

              <Button type="submit" size="lg" loading={loading} className="group w-full">
                Create the company
                {/* The arrow moves a little when the mouse is over the button. */}
                {!loading && (
                  <Icon
                    path="M3 8h10 M9 4l4 4-4 4"
                    className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                )}
              </Button>
            </form>

            <Text size="sm" muted className="text-center">
              Already have an account?{" "}
              <TextLink
                href={loginHref}
                
              >
                Sign in
              </TextLink>
            </Text>

            {/* There is no picture on a phone, so the reasons go under the form. */}
            <div className="mt-4 border-t border-line pt-8 text-fg @3xl:hidden">
              <Benefits />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A few fields with a common title and a line after it. */
function Part({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();

  return (
    <div role="group" aria-labelledby={id} className="grid grid-cols-1 gap-4">
      <p
        id={id}
        className="flex items-center gap-3 text-xs text-muted after:h-px after:flex-1 after:bg-line"
      >
        {title}
      </p>
      {children}
    </div>
  );
}

/** The color of the text comes from outside: white on the picture, usual under the form. */
function Benefits() {
  return (
    <ul className="grid gap-5">
      {benefits.map(({ title, text, icon }) => (
        <li key={title} className="flex items-center gap-3 text-sm">
          <span className="grid size-9 shrink-0 place-items-center rounded-(--jasro-radius) border border-current/15 bg-current/8">
            <Icon path={icon} className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="font-medium">{title}</p>
            <p className="opacity-75">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Icon({ path, className }: { path: string; className?: string }) {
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
      <path d={path} />
    </svg>
  );
}
