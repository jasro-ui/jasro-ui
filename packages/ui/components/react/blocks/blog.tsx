import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Heading, Text } from "../typography";
import { PostGrid } from "./blog/post-grid";
import type { Post } from "./blog/post";

export { PostCard, type PostCardProps } from "./blog/post-card";
export { PostGrid } from "./blog/post-grid";
export { PostInfo } from "./blog/post-info";
export type { Post } from "./blog/post";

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
