"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { FileUpload } from "../file-upload";
import { Input } from "../input";
import { Label } from "../label";
import { TagsInput } from "../tags-input";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

export interface Mail02Letter {
  to: string[];
  subject: string;
  text: string;
  files: File[];
}

const isEmail = (text: string) => /^\S+@\S+\.\S+$/.test(text);

export interface Mail02Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  /** Who is already in the letter. */
  to?: string[];
  /** Send the letter here. An error thrown inside shows under the form. */
  onSend?: (letter: Mail02Letter) => void | Promise<void>;
}

/** A new letter: several people, a subject, the text and files. */
export function Mail02({
  heading = "New letter",
  to: start = ["aziza@example.com"],
  onSend,
  className,
  ...props
}: Mail02Props) {
  const [to, setTo] = useState(start);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("");
    setLoading(true);
    try {
      await onSend?.({
        to,
        subject: String(data.get("subject")),
        text: String(data.get("text")),
        files,
      });
      form.reset();
      setTo([]);
      setFiles([]);
      setStatus("Sent");
    } catch (reason) {
      setStatus(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("w-full text-fg", className)} {...props}>
      <Card>
        <form onSubmit={onSubmit} className="grid gap-4">
          <Heading level={3} size={4}>
            {heading}
          </Heading>
          <Label className="grid gap-2">
            To
            <TagsInput
              required
              inputMode="email"
              placeholder="name@example.com"
              value={to}
              onValueChange={setTo}
              validate={(email) =>
                isEmail(email) ? undefined : "This does not look like an email"
              }
            />
          </Label>
          <Label className="grid gap-2">
            Subject
            <Input name="subject" autoComplete="off" />
          </Label>
          <Label className="grid gap-2">
            Text
            <Textarea name="text" required className="min-h-32" />
          </Label>
          <FileUpload
            multiple
            maxSize={10 * 1024 * 1024}
            label="Add files"
            hint="Up to 10 MB each"
            files={files}
            onFilesChange={setFiles}
          />
          <div className="flex items-center gap-3">
            <Button type="submit" loading={loading}>
              Send
            </Button>
            <Text size="sm" muted role="status">
              {status}
            </Text>
          </div>
        </form>
      </Card>
    </div>
  );
}
