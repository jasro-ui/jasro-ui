import { twMerge } from "tailwind-merge";
import { Heading, Text } from "../typography";
import { type BlogProps, PostInfo } from "./blog";

/** Only text, without pictures: fast to read and easy to keep. */
export function BlogList({ posts, className, ...props }: BlogProps) {
  return (
    <section className={twMerge("@container grid w-full max-w-2xl gap-8", className)} {...props}>
      <Heading level={2} size={1}>
        Notes
      </Heading>
      <ul className="border-b border-line">
        {posts.map((post) => (
          <li key={post.href} className="group/post relative grid gap-2 border-t border-line py-6">
            <PostInfo post={post} />
            <Heading level={3}>
              <a
                href={post.href}
                className="underline-offset-4 group-hover/post:underline after:absolute after:inset-0 after:rounded-(--jasro-radius) focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
              >
                {post.title}
              </a>
            </Heading>
            <Text muted>{post.text}</Text>
          </li>
        ))}
      </ul>
    </section>
  );
}
