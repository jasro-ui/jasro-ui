"use client";

import { type ComponentProps, useId } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import { Label } from "../label";
import { Switch } from "../switch";
import { Heading, Text } from "../typography";
import { ResetPasswordCurrent, type ResetPasswordCurrentProps } from "./reset-password-current";

export interface Session {
  id: string;
  /** For example "Chrome on Windows". */
  device: string;
  /** For example "Tashkent, 2 days ago". */
  place: string;
  /** The device the user is looking from right now. */
  current?: boolean;
}

export interface SettingsSecurityProps extends Omit<ComponentProps<"div">, "children"> {
  sessions: Session[];
  /** Sign out on this device. The list itself lives in your app. */
  onSignOut?: (id: string) => void;
  twoStep: boolean;
  onTwoStepChange?: (on: boolean) => void;
  /** Check the old password and save the new one here. */
  onPassword?: ResetPasswordCurrentProps["onSave"];
  forgotHref?: string;
}

/** The password, the two-step check and the devices where the user is signed in. */
export function SettingsSecurity({
  sessions,
  onSignOut,
  twoStep,
  onTwoStepChange,
  onPassword,
  forgotHref,
  className,
  ...props
}: SettingsSecurityProps) {
  const id = useId();

  return (
    <div className={twMerge("grid w-full max-w-2xl gap-6", className)} {...props}>
      <ResetPasswordCurrent onSave={onPassword} forgotHref={forgotHref} className="max-w-none" />

      <Card className="flex items-center justify-between gap-6 p-6">
        <div className="grid gap-1">
          <Label htmlFor={id} className="text-lg/7 font-semibold">
            Two-step check
          </Label>
          <Text id={`${id}-text`} size="sm" muted>
            Besides the password, ask for a code from the phone.
          </Text>
        </div>
        <Switch
          id={id}
          checked={twoStep}
          onChange={(event) => onTwoStepChange?.(event.target.checked)}
          aria-describedby={`${id}-text`}
        />
      </Card>

      <Card className="grid gap-2 p-6">
        <Heading size={3}>Devices</Heading>
        <ul className="grid divide-y divide-line">
          {sessions.map(({ id: session, device, place, current }) => (
            <li key={session} className="flex items-center justify-between gap-4 py-3 last:pb-0">
              <div className="min-w-0 text-sm">
                <p className="font-medium">{device}</p>
                <p className="text-muted">{place}</p>
              </div>
              {current ? (
                <Badge variant="soft">This device</Badge>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  aria-label={`Sign out: ${device}`}
                  onClick={() => onSignOut?.(session)}
                >
                  Sign out
                </Button>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
