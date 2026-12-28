"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Tab, Tabs, TabsList } from "../tabs";
import { Heading, Text } from "../typography";

const fields = {
  email: { title: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  phone: { title: "Phone", type: "tel", autoComplete: "tel", placeholder: "+1 555 123 4567" },
} as const;

type Way = keyof typeof fields;

export interface ForgotPasswordPhoneProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send a link or a code here. Throw an Error to show its text above the field. */
  onSend?: (way: Way, contact: string) => void | Promise<void>;
  loginHref?: string;
}

/** The user chooses where to get the way back: an email or a phone. */
export function ForgotPasswordPhone({
  onSend,
  loginHref = "/login",
  className,
  ...props
}: ForgotPasswordPhoneProps) {
  const id = useId();
  const [way, setWay] = useState<Way>("email");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const { title, ...field } = fields[way];

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const contact = String(new FormData(event.currentTarget).get("contact"));
    setError("");
    setLoading(true);
    try {
      await onSend?.(way, contact);
      setSentTo(contact);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div role="status" className="grid gap-1">
        <Heading>{sentTo ? "Message sent" : "Restore access"}</Heading>
        <Text size="sm" muted className="wrap-anywhere">
          {sentTo
            ? `If there is an account for ${sentTo}, the message is already there.`
            : "Where should we send the message?"}
        </Text>
      </div>

      {sentTo ? (
        <Button variant="outline" size="lg" onClick={() => setSentTo("")} className="w-full">
          Try another way
        </Button>
      ) : (
        <div className="grid gap-4">
          <Tabs
            value={way}
            onValueChange={(next: Way) => {
              setWay(next);
              setError("");
            }}
          >
            <TabsList aria-label="Where to send" className="w-full">
              <Tab value="email" className="flex-1">
                Email
              </Tab>
              <Tab value="phone" className="flex-1">
                Phone
              </Tab>
            </TabsList>
          </Tabs>
          <form onSubmit={onSubmit} className="grid gap-4">
            {error && <Alert variant="danger" title={error} />}
            <div className="grid gap-2">
              <Label htmlFor={id}>{title}</Label>
              <Input key={way} id={id} name="contact" required {...field} />
            </div>
            <Button type="submit" size="lg" loading={loading} className="w-full">
              Send
            </Button>
          </form>
        </div>
      )}

      <Text size="sm" className="text-center">
        <a
          href={loginHref}
          className="rounded-(--jasro-radius-sm) font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Back to sign in
        </a>
      </Text>
    </Card>
  );
}
