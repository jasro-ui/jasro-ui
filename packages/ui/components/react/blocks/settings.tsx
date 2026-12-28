"use client";

import { type ComponentProps, useEffect, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Avatar } from "../avatar";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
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
import { Switch } from "../switch";
import { Textarea } from "../textarea";
import { Heading, Text } from "../typography";

const notifications = [
  { name: "news", title: "News", text: "What is new in the product, once a month." },
  { name: "security", title: "Security", text: "Sign-ins from new devices." },
] as const;

export interface Profile {
  name: string;
  email: string;
  about: string;
  /** The address of the picture. */
  photo?: string;
  news: boolean;
  security: boolean;
}

export interface SettingsProps extends Omit<ComponentProps<"div">, "children"> {
  profile: Profile;
  /** Save the changes here. photo is a file only if the user chose a new one. */
  onSave?: (changes: Omit<Profile, "photo"> & { photo?: File }) => void | Promise<void>;
  /** Without it there is no part about deleting the account. */
  onDelete?: () => void | Promise<void>;
}

export function Settings({ profile, onSave, onDelete, className, ...props }: SettingsProps) {
  const id = useId();
  const [photo, setPhoto] = useState<File>();
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photo) return;
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      await onSave?.({
        name: String(data.get("name")),
        email: String(data.get("email")),
        about: String(data.get("about")),
        news: data.has("news"),
        security: data.has("security"),
        photo,
      });
      setSaved(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={twMerge("grid w-full max-w-2xl gap-6", className)} {...props}>
      <form onSubmit={onSubmit} onChange={() => setSaved(false)} className="grid gap-6">
        <Card className="grid gap-6 p-6">
          <Heading size={3}>Profile</Heading>
          <div className="flex items-center gap-4">
            <Avatar name={profile.name} src={preview || profile.photo} className="size-16 text-xl" />
            <label
              className={buttonClass({
                variant: "outline",
                className: "relative has-focus-visible:outline-2",
              })}
            >
              Change the photo
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => setPhoto(event.target.files?.[0] ?? photo)}
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={`${id}-name`}>Name</Label>
              <Input
                id={`${id}-name`}
                name="name"
                autoComplete="name"
                defaultValue={profile.name}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-email`}>Email</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                defaultValue={profile.email}
                required
              />
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor={`${id}-about`}>About you</Label>
              <Textarea
                id={`${id}-about`}
                name="about"
                maxLength={200}
                defaultValue={profile.about}
              />
            </div>
          </div>
        </Card>

        <Card className="grid gap-4 p-6">
          <Heading size={3}>Notifications</Heading>
          {notifications.map(({ name, title, text }) => (
            <div key={name} className="flex items-center justify-between gap-6">
              <div>
                <Label htmlFor={`${id}-${name}`}>{title}</Label>
                <Text id={`${id}-${name}-text`} size="sm" muted>
                  {text}
                </Text>
              </div>
              <Switch
                id={`${id}-${name}`}
                name={name}
                defaultChecked={profile[name]}
                aria-describedby={`${id}-${name}-text`}
              />
            </div>
          ))}
        </Card>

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

      {onDelete && <DeleteAccount onDelete={onDelete} />}
    </div>
  );
}

function DeleteAccount({ onDelete }: Required<Pick<SettingsProps, "onDelete">>) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setError("");
    setLoading(true);
    try {
      await onDelete();
      setOpen(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
      <div className="grid gap-1">
        <Heading size={3}>Delete the account</Heading>
        <Text size="sm" muted>
          Your data will be gone for good.
        </Text>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="danger" />}>Delete</DialogTrigger>
        <DialogContent>
          <DialogTitle>Delete the account?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
          {error && <Alert variant="danger" title={error} className="mt-4" />}
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button variant="danger" loading={loading} onClick={() => void remove()}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
