import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Heading, type HeadingProps, Text } from "../../typography";
import { PostInfo } from "./post-info";
import type { Post } from "./post";

export interface PostCardProps extends Omit<ComponentProps<"article">, "children"> {
  post: Post;
  /** The size of the title. */
  size?: HeadingProps["size"];
}

/** One article. A click anywhere on it opens the page. */
export function PostCard({ post, size = 4, className, ...props }: PostCardProps) {
  return (
    <article className={twMerge("group/post relative grid gap-4", className)} {...props}>
      <div className="aspect-3/2 overflow-hidden rounded-(--jasro-radius-xl) bg-surface">
        <img
          src={post.image}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-(--jasro-speed-slow) ease-(--jasro-ease) group-hover/post:scale-103 motion-reduce:transition-none"
        />
      </div>
      <div className="grid content-start gap-2">
        <PostInfo post={post} />
        <Heading level={3} size={size}>
          <a
            href={post.href}
            className="after:absolute after:inset-0 after:rounded-(--jasro-radius-xl) focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary"
          >
            {post.title}
          </a>
        </Heading>
        <Text size="sm" muted>
          {post.text}
        </Text>
      </div>
    </article>
  );
}
