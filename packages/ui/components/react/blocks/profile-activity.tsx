import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Heading, Text } from "../typography";
import { FollowButton, ProfileNumbers, type ProfileProps } from "./profile";

export interface ProfileActivityProps extends Omit<ProfileProps, "writeHref"> {
  /** The newest is the first. */
  events: { id: string; title: string; text?: string; time: string }[];
}

/** The person on the left, what they have been doing on the right. */
export function ProfileActivity({
  person,
  numbers = [],
  events,
  defaultFollowing,
  onFollow,
  className,
  ...props
}: ProfileActivityProps) {
  return (
    <section className={twMerge("@container w-full max-w-4xl", className)} {...props}>
      <div className="grid items-start gap-10 @3xl:grid-cols-[16rem_1fr]">
        <div className="grid justify-items-start gap-5">
          <Avatar name={person.name} src={person.photo} className="size-20 text-xl" />
          <div className="grid gap-1">
            <Heading level={2}>{person.name}</Heading>
            <Text muted>{person.job}</Text>
            <Text size="sm" className="mt-2">
              {person.about}
            </Text>
          </div>
          <ProfileNumbers numbers={numbers} />
          <FollowButton
            defaultFollowing={defaultFollowing}
            onFollow={onFollow}
            className="w-full"
          />
        </div>
        <div className="grid gap-5">
          <Heading level={3}>What is new</Heading>
          <ol>
            {events.map(({ id, title, text, time }) => (
              // The line between the dots stops at the last one
              <li
                key={id}
                className="relative grid gap-1 pb-8 pl-6 before:absolute before:top-2 before:left-0 before:size-2 before:rounded-full before:bg-primary after:absolute after:top-5 after:bottom-0 after:left-[3.5px] after:w-px after:bg-line last:pb-0 last:after:hidden"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-medium">{title}</p>
                  <span className="text-sm text-muted">{time}</span>
                </div>
                {text && (
                  <Text size="sm" muted>
                    {text}
                  </Text>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
