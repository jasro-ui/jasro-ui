import type { Post } from "./post";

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
