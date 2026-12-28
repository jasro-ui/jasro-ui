"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Avatar } from "../avatar";
import { Button } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Select, SelectItem } from "../select";
import { Heading, Text } from "../typography";

const roles = ["Admin", "Editor", "Viewer"];

export interface Member {
  id: string;
  name: string;
  email: string;
  /** Admin, Editor or Viewer. The owner cannot be changed or removed. */
  role: string;
}

export interface SettingsTeamProps extends Omit<ComponentProps<"div">, "children"> {
  members: Member[];
  onInvite?: (email: string, role: string) => void | Promise<void>;
  onRoleChange?: (id: string, role: string) => void;
  onRemove?: (id: string) => void;
}

/** Who works in the team, what each may do, and an invitation. The list itself lives in your app. */
export function SettingsTeam({
  members,
  onInvite,
  onRoleChange,
  onRemove,
  className,
  ...props
}: SettingsTeamProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Editor");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [invited, setInvited] = useState("");

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onInvite?.(email, role);
      setInvited(email);
      setEmail("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("@container grid w-full max-w-2xl gap-6", className)} {...props}>
      <Card className="grid gap-4 p-6">
        <div className="grid gap-1">
          <Heading size={3}>Invite a person</Heading>
          <Text size="sm" muted>
            They will get a letter with a link.
          </Text>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid items-end gap-3 @lg:grid-cols-[1fr_8rem_auto]">
            <div className="grid gap-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-role`}>Role</Label>
              <Select
                id={`${id}-role`}
                value={role}
                onValueChange={(next) => next && setRole(next)}
                className="w-full"
              >
                {roles.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <Button type="submit" loading={loading}>
              Invite
            </Button>
          </div>
          <Text size="sm" muted role="status" className="empty:hidden">
            {invited && `The invitation is sent to ${invited}`}
          </Text>
        </form>
      </Card>

      <Card className="grid gap-2 p-6">
        <Heading size={3}>Team</Heading>
        <ul className="grid divide-y divide-line">
          {members.map((member) => (
            <li
              key={member.id}
              className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2 py-3 last:pb-0"
            >
              <Avatar name={member.name} size="lg" aria-hidden="true" />
              <div className="min-w-40 flex-1 text-sm">
                <p className="truncate font-medium">{member.name}</p>
                <p className="truncate text-muted">{member.email}</p>
              </div>
              {member.role === "Owner" ? (
                <Text as="span" size="sm" muted>
                  Owner
                </Text>
              ) : (
                <div className="flex gap-2">
                  <Select
                    aria-label={`Role of ${member.name}`}
                    value={member.role}
                    onValueChange={(next) => next && onRoleChange?.(member.id, next)}
                    className="w-28"
                  >
                    {roles.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </Select>
                  <Button
                    variant="ghost"
                    aria-label={`Remove ${member.name}`}
                    onClick={() => onRemove?.(member.id)}
                  >
                    Remove
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
