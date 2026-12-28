"use client";

import { type ComponentProps, useId, useState } from "react";
import { Alert } from "../alert";
import { Button, type ButtonProps } from "../button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { Input } from "../input";
import { Label } from "../label";

export interface ForgotPasswordDialogProps extends ButtonProps {
  /** Send the letter with a link here. Throw an Error to show its text above the field. */
  onSend?: (email: string) => void | Promise<void>;
}

/** A button with a window: the user stays on the sign-in page. Its look is set as for Button. */
export function ForgotPasswordDialog({
  onSend,
  variant = "ghost",
  children = "Forgot your password?",
  ...props
}: ForgotPasswordDialogProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setError("");
    setLoading(true);
    try {
      await onSend?.(email);
      setSentTo(email);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setSentTo("");
          setError("");
        }
      }}
    >
      <DialogTrigger render={<Button variant={variant} {...props} />}>{children}</DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogTitle>{sentTo ? "Check your email" : "New password"}</DialogTitle>
        <DialogDescription className="wrap-anywhere">
          {sentTo
            ? `If there is an account for ${sentTo}, the link is already there.`
            : "We will send a link to your email."}
        </DialogDescription>
        {sentTo ? (
          <DialogFooter>
            <DialogClose render={<Button />}>Done</DialogClose>
          </DialogFooter>
        ) : (
          <form onSubmit={onSubmit} className="mt-4 grid gap-4">
            {error && <Alert variant="danger" title={error} />}
            <div className="grid gap-2">
              <Label htmlFor={id}>Email</Label>
              <Input
                id={id}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <DialogFooter className="mt-2">
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button type="submit" loading={loading}>
                Send the link
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
