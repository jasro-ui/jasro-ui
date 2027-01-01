"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";
import { FollowButton } from "./profile/follow-button";
import { ProfileNumbers } from "./profile/profile-numbers";

export { FollowButton, type FollowButtonProps } from "./profile/follow-button";
export { ProfileNumbers } from "./profile/profile-numbers";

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
