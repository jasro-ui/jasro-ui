"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Button, type ButtonProps, buttonClass } from "../button";
import { Heading, Text } from "../typography";

export interface Person {
  name: string;
  job: string;
  about: string;
  /** The address of the photo. Without it there are the first letters of the name. */
  photo?: string;
}

export interface ProfileProps extends Omit<ComponentProps<"section">, "children"> {
  person: Person;
  numbers?: { title: string; value: string }[];
  writeHref?: string;
  defaultFollowing?: boolean;
  onFollow?: (following: boolean) => void;
}

/** A page of a person: a photo, a few words, numbers and two buttons. */
export function Profile({
  person,
  numbers = [],
  writeHref = "/messages",
  defaultFollowing,
  onFollow,
  className,
  ...props
}: ProfileProps) {
  return (
    <section
      className={twMerge("grid w-full max-w-md justify-items-center gap-6 text-center", className)}
      {...props}
    >
      <Avatar name={person.name} src={person.photo} className="size-24 text-2xl" />
      <div className="grid gap-1">
        <Heading level={2}>{person.name}</Heading>
        <Text muted>{person.job}</Text>
        <Text className="mt-2">{person.about}</Text>
      </div>
      <ProfileNumbers numbers={numbers} />
      <div className="flex gap-2">
        <FollowButton size="lg" defaultFollowing={defaultFollowing} onFollow={onFollow} />
        <a href={writeHref} className={buttonClass({ variant: "outline", size: "lg" })}>
          Write
        </a>
      </div>
    </section>
  );
}

export function ProfileNumbers({ numbers }: { numbers: { title: string; value: string }[] }) {
  if (numbers.length === 0) return null;

  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {numbers.map(({ title, value }) => (
        <div key={title} className="flex flex-col-reverse">
          <dt className="text-sm text-muted">{title}</dt>
          <dd className="text-lg/7 font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface FollowButtonProps extends Omit<ButtonProps, "children" | "onClick" | "variant"> {
  defaultFollowing?: boolean;
  onFollow?: (following: boolean) => void;
}

export function FollowButton({ defaultFollowing = false, onFollow, ...props }: FollowButtonProps) {
  const [following, setFollowing] = useState(defaultFollowing);

  return (
    <Button
      variant={following ? "soft" : "primary"}
      aria-pressed={following}
      onClick={() => {
        setFollowing(!following);
        onFollow?.(!following);
      }}
      {...props}
    >
      {following ? "Following" : "Follow"}
    </Button>
  );
}
