import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Card } from "../card";
import { Text, TextLink } from "../typography";
import { FollowButton, type Person } from "./profile";

export interface ProfileCardProps extends Omit<ComponentProps<"article">, "children"> {
  person: Person;
  href: string;
  defaultFollowing?: boolean;
  onFollow?: (following: boolean) => void;
}

/** One person in a list: a team, authors or people one may know. */
export function ProfileCard({
  person,
  href,
  defaultFollowing,
  onFollow,
  className,
  ...props
}: ProfileCardProps) {
  return (
    <article className={twMerge("grid w-full", className)} {...props}>
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <Avatar name={person.name} src={person.photo} size="xl" />
          <div className="min-w-0">
            <TextLink
              href={href}
              variant="hover" className="block truncate font-medium"
            >
              {person.name}
            </TextLink>
            <Text size="sm" muted className="truncate">
              {person.job}
            </Text>
          </div>
        </div>
        <Text size="sm">{person.about}</Text>
        <FollowButton
          size="sm"
          aria-label={`Follow: ${person.name}`}
          defaultFollowing={defaultFollowing}
          onFollow={onFollow}
          className="mt-auto"
        />
      </Card>
    </article>
  );
}
