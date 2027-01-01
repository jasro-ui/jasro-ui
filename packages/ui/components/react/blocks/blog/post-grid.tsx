import { PostCard } from "./post-card";
import type { Post } from "./post";

export function PostGrid({ posts }: { posts: Post[] }) {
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
