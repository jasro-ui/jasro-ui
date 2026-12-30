"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Tab, Tabs, TabsList } from "../tabs";
import { Heading, Text, TextLink } from "../typography";

const fields = {
  email: { title: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  phone: { title: "Phone", type: "tel", autoComplete: "tel", placeholder: "+1 555 123 4567" },
} as const;

type Way = keyof typeof fields;

export interface ForgotPassword03Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send a link or a code here. Throw an Error to show its text above the field. */
  onSend?: (way: Way, contact: string) => void | Promise<void>;
  loginHref?: string;
}

/** The user chooses where to get the way back: an email or a phone. */
export function ForgotPassword03({
  onSend,
  loginHref = "/login",
  className,
  ...props
}: ForgotPassword03Props) {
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
      <div role="status" className="grid gap-1 text-center">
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
            <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
Send
{/* The arrow moves a little when the mouse is over the button. */}
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"><path d="M3 8h10 M9 4l4 4-4 4" /></svg>)}
</Button>
          </form>
        </div>
      )}

      <Text size="sm" className="text-center">
        <TextLink
          href={loginHref}
          
        >
          Back to sign in
        </TextLink>
      </Text>
    </Card>
  );
}
