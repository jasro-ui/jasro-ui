import { twMerge } from "tailwind-merge";
import { Heading } from "../typography";
import { type BlogProps, PostCard, PostGrid } from "./blog";

/** The newest article is large, the others stand under it. */
export function BlogFeatured({ posts, className, ...props }: BlogProps) {
  const [first, ...others] = posts;

  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-12", className)} {...props}>
      {first && (
        <PostCard
          post={first}
          size={2}
          className="items-center gap-6 @3xl:grid-cols-[3fr_2fr] @3xl:gap-10"
        />
      )}
      {others.length > 0 && (
        <div className="grid gap-6 border-t border-line pt-8">
          <Heading level={2} size={3}>
            Read also
          </Heading>
          <PostGrid posts={others} />
        </div>
      )}
    </section>
  );
}
