"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Heading, Text } from "../typography";
import { ResetPassword01 } from "./reset-password-01";
import { VerifyCode01 } from "./verify-code-01";

export interface ForgotPassword04Props extends Omit<ComponentProps<"div">, "children"> {
  /** Send a code to this email here. It is also called for a new code. */
  onSend?: (email: string) => void | Promise<void>;
  /** Check the code here. Throw an Error to show its text under the cells. */
  onVerify?: (email: string, code: string) => void | Promise<void>;
  /** Save the new password here. The code comes too, so that the server can check it again. */
  onSave?: (data: { email: string; code: string; password: string }) => void | Promise<void>;
  loginHref?: string;
}

/** The whole way on one page: an email, a code from the letter, a new password. */
export function ForgotPassword04({
  onSend,
  onVerify,
  onSave,
  loginHref = "/login",
  className,
  ...props
}: ForgotPassword04Props) {
  const id = useId();
  const [step, setStep] = useState<"email" | "code" | "password">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSend?.(email);
      setStep("code");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("w-full max-w-sm", className)} {...props}>
      {step === "email" && (
        <Card className="grid gap-6 p-6">
          <div className="grid gap-1 text-center">
            <Heading>Forgot your password?</Heading>
            <Text size="sm" muted>
              We will send a code to your email.
            </Text>
          </div>
          <form onSubmit={onSubmit} className="grid gap-4">
            {error && <Alert variant="danger" title={error} />}
            <div className="grid gap-2">
              <Label htmlFor={id}>Email</Label>
              <Input
                id={id}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <Button type="submit" size="lg" loading={loading} className="mt-2 group w-full">
Send a code
{/* The arrow moves a little when the mouse is over the button. */}
{!loading && (<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-(--jasro-speed-fast) group-hover:translate-x-0.5 motion-reduce:transition-none"><path d="M3 8h10 M9 4l4 4-4 4" /></svg>)}
</Button>
          </form>
        </Card>
      )}
      {step === "code" && (
        <VerifyCode01
          autoFocus
          contact={email}
          onContactChange={() => setStep("email")}
          onResend={() => onSend?.(email)}
          onVerify={async (next) => {
            await onVerify?.(email, next);
            setCode(next);
            setStep("password");
          }}
        />
      )}
      {step === "password" && (
        <ResetPassword01
          loginHref={loginHref}
          onSave={(password) => onSave?.({ email, code, password })}
        />
      )}
    </div>
  );
}
