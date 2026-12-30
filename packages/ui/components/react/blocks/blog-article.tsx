import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Heading, Text } from "../typography";
import { type Post, PostInfo } from "./blog";

// The text of an article often comes from Markdown, so its tags are styled from here.
const content = `grid gap-5 text-base/7 text-fg [&_a]:underline [&_a]:underline-offset-4
  [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-5
  [&_blockquote]:text-lg/8 [&_h2]:mt-5 [&_h2]:text-2xl/8 [&_h2]:font-semibold
  [&_h2]:tracking-tight [&_img]:rounded-(--jasro-radius-lg) [&_li]:pl-1 [&_ol]:list-decimal
  [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5`;

export interface BlogArticleProps extends Omit<ComponentProps<"article">, "children"> {
  post: Omit<Post, "href">;
  author: { name: string; job: string; photo?: string };
  /** The text: ordinary p, h2, ul, blockquote and so on. */
  children: ReactNode;
}

/** The page of one article. */
export function BlogArticle({ post, author, className, children, ...props }: BlogArticleProps) {
  return (
    <article className={twMerge("grid w-full max-w-2xl gap-8", className)} {...props}>
      <header className="grid gap-4">
        <PostInfo post={post} />
        <Heading level={1}>{post.title}</Heading>
        <Text size="lg" muted>
          {post.text}
        </Text>
        <div className="mt-2 flex items-center gap-3 text-sm">
          <Avatar name={author.name} src={author.photo} size="lg" />
          <div>
            <p className="font-medium">{author.name}</p>
            <p className="text-muted">{author.job}</p>
          </div>
        </div>
      </header>
      <img
        src={post.image}
        alt=""
        className="aspect-2/1 w-full rounded-(--jasro-radius-xl) object-cover"
      />
      <div className={content}>{children}</div>
    </article>
  );
}
