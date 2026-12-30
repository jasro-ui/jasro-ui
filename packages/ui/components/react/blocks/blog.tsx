import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Heading, type HeadingProps, Text } from "../typography";

export interface Post {
  title: string;
  text: string;
  topic: string;
  /** Year, month, day: "2026-12-24". */
  date: string;
  image: string;
  href: string;
}

export interface BlogProps extends Omit<ComponentProps<"section">, "children"> {
  /** The newest is the first. */
  posts: Post[];
}

/** Articles with pictures in rows. */
export function Blog({ posts, className, ...props }: BlogProps) {
  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-8", className)} {...props}>
      <div className="grid gap-2">
        <Heading level={2} size={1}>
          Blog
        </Heading>
        <Text size="lg" muted>
          What we learn while we build the product.
        </Text>
      </div>
      <PostGrid posts={posts} />
    </section>
  );
}

export function PostGrid({ posts }: Pick<BlogProps, "posts">) {
  return (
    <ul className="grid gap-x-6 gap-y-10 @xl:grid-cols-2 @3xl:grid-cols-3">
      {posts.map((post) => (
        <li key={post.href}>
          <PostCard post={post} />
        </li>
      ))}
    </ul>
  );
}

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

const dates = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function PostInfo({ post }: { post: Pick<Post, "topic" | "date"> }) {
  return (
    <p className="flex flex-wrap gap-x-2 text-sm text-muted">
      <span className="font-medium text-fg">{post.topic}</span>
      <time dateTime={post.date}>{dates.format(new Date(post.date))}</time>
    </p>
  );
}
