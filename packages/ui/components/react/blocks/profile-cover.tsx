import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";
import { FollowButton, ProfileNumbers, type ProfileProps } from "./profile";

export interface ProfileCoverProps extends ProfileProps {
  /** The address of the wide picture. It is only a decoration, so screen readers skip it. */
  image: string;
}

/** A wide picture on top, the photo of the person lies on its edge. */
export function ProfileCover({
  person,
  image,
  numbers = [],
  writeHref = "/messages",
  defaultFollowing,
  onFollow,
  className,
  ...props
}: ProfileCoverProps) {
  return (
    <section className={twMerge("@container w-full max-w-3xl", className)} {...props}>
      <img
        src={image}
        alt=""
        className="h-40 w-full rounded-(--jasro-radius-xl) object-cover @xl:h-56"
      />
      <div className="grid gap-5 px-2 @xl:px-6">
        <div className="flex items-end justify-between gap-4">
          <Avatar
            name={person.name}
            src={person.photo}
            className="-mt-12 size-24 text-2xl ring-4 ring-bg"
          />
          <div className="flex gap-2">
            <a href={writeHref} className={buttonClass({ variant: "outline" })}>
              Write
            </a>
            <FollowButton defaultFollowing={defaultFollowing} onFollow={onFollow} />
          </div>
        </div>
        <div className="grid gap-1">
          <Heading level={2}>{person.name}</Heading>
          <Text muted>{person.job}</Text>
          <Text className="mt-2 max-w-xl">{person.about}</Text>
        </div>
        <ProfileNumbers numbers={numbers} />
      </div>
    </section>
  );
}
