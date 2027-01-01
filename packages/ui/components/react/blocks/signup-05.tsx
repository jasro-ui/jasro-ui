"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Input, PasswordInput } from "../input";
import { Label } from "../label";
import { Select, SelectItem } from "../select";
import { Heading, Text, TextLink } from "../typography";
import { Benefits } from "./signup-05/benefits";
import { Icon } from "./signup-05/icon";
import { Part } from "./signup-05/part";

const PASSWORD_LENGTH = 8;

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
