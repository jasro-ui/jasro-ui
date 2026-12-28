"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { FileUpload } from "../file-upload";
import { Input } from "../input";
import { Label } from "../label";
import { Select, SelectItem } from "../select";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

const topics = ["Something does not work", "Payment", "An idea", "Something else"];
const MAX_FILE = 5 * 1024 * 1024;

export interface ContactSupportProps extends Omit<ComponentProps<"div">, "children"> {
  /** Send the request here. Throw an Error to show its text above the fields. */
  onSend?: (data: {
    topic: string;
    email: string;
    message: string;
    files: File[];
  }) => void | Promise<void>;
}

/** A request for help: a topic, what happened and screenshots. */
export function ContactSupport({ onSend, className, ...props }: ContactSupportProps) {
  const id = useId();
  const [topic, setTopic] = useState(topics[0]!);
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      await onSend?.({
        topic,
        email: String(data.get("email")),
        message: String(data.get("message")),
        files,
      });
      setFiles([]);
      setSent(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-lg gap-6 p-6", className)} {...props}>
      <div role="status" className="grid gap-1">
        <Heading>{sent ? "We are on it" : "Need help?"}</Heading>
        <Text size="sm" muted>
          {sent
            ? "The answer will come to your email."
            : "Tell us what happened. A screenshot often says more than words."}
        </Text>
      </div>

      {sent ? (
        <Button variant="outline" onClick={() => setSent(false)} className="justify-self-start">
          Send another request
        </Button>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid gap-2">
            <Label htmlFor={`${id}-topic`}>Topic</Label>
            <Select
              id={`${id}-topic`}
              value={topic}
              onValueChange={(next) => next && setTopic(next)}
              className="w-full"
            >
              {topics.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-email`}>Email</Label>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-message`}>What happened</Label>
            <Textarea id={`${id}-message`} name="message" className="min-h-28" required />
          </div>
          <FileUpload
            label="Add screenshots"
            hint="Pictures up to 5 MB"
            accept="image/*"
            multiple
            maxSize={MAX_FILE}
            files={files}
            onFilesChange={setFiles}
          />
          <Button type="submit" size="lg" loading={loading} className="w-full">
            Send
          </Button>
        </form>
      )}
    </Card>
  );
}
