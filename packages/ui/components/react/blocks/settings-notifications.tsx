"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Checkbox } from "../checkbox";
import { Table } from "../table";
import { Heading, Text } from "../typography";

const channels = [
  { id: "email", title: "Email" },
  { id: "push", title: "Phone" },
  { id: "app", title: "In the app" },
];

const topics = [
  { id: "messages", title: "Messages", text: "Somebody wrote to you." },
  { id: "tasks", title: "Tasks", text: "You got a task or its date is close." },
  { id: "payments", title: "Payments", text: "Invoices and failed payments." },
  { id: "news", title: "News", text: "What is new in the product." },
];

export interface SettingsNotificationsProps extends Omit<ComponentProps<"form">, "children"> {
  /** What is on, as "topic.channel": for example "messages.email". */
  defaultEnabled?: string[];
  onSave?: (enabled: string[]) => void | Promise<void>;
}

/** What to tell about and where: a table of checkboxes. */
export function SettingsNotifications({
  defaultEnabled = [],
  onSave,
  className,
  ...props
}: SettingsNotificationsProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const enabled = new FormData(event.currentTarget).getAll("enabled").map(String);
    setError("");
    setLoading(true);
    try {
      await onSave?.(enabled);
      setSaved(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      onChange={() => setSaved(false)}
      className={twMerge("grid w-full max-w-2xl gap-6", className)}
      {...props}
    >
      <div className="grid gap-1">
        <Heading>Notifications</Heading>
        <Text muted>Choose what to tell you about and where.</Text>
      </div>
      <Table>
        <thead>
          <tr>
            <th>About</th>
            {channels.map(({ id, title }) => (
              <th key={id} className="px-2 text-center">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {topics.map((topic) => (
            <tr key={topic.id}>
              <th>
                {topic.title}
                <span className="hidden font-normal text-muted sm:block">{topic.text}</span>
              </th>
              {channels.map((channel) => (
                <td key={channel.id} className="px-2">
                  <Checkbox
                    name="enabled"
                    value={`${topic.id}.${channel.id}`}
                    defaultChecked={defaultEnabled.includes(`${topic.id}.${channel.id}`)}
                    aria-label={`${topic.title}: ${channel.title}`}
                    className="mx-auto"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
      {error && <Alert variant="danger" title={error} />}
      <div className="flex items-center justify-end gap-3">
        <Text size="sm" muted role="status">
          {saved && "Saved"}
        </Text>
        <Button type="submit" loading={loading}>
          Save
        </Button>
      </div>
    </form>
  );
}
