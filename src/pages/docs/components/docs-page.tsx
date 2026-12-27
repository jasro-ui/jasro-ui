import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { type ReactNode, useRef } from "react";

import { CopyPageButton } from "@/pages/docs/components/copy-page-button.tsx";
import { DocsToc, type TocItem } from "@/pages/docs/components/docs-toc.tsx";
import { m } from "@/paraglide/messages.js";

export interface PageLink {
  title: string;
  to: LinkProps["to"];
}

/** Каркас страницы документации: заголовок, статья, соседние страницы и оглавление справа. */
export function DocsPage({
  title,
  description,
  toc,
  prev,
  next,
  children,
}: {
  title: string;
  description: string;
  toc: TocItem[];
  prev?: PageLink;
  next?: PageLink;
  children: ReactNode;
}) {
  const articleRef = useRef<HTMLElement>(null);

  return (
    <div className="grid xl:grid-cols-[minmax(0,1fr)_18rem]">
      <main className="mx-auto w-full max-w-2xl min-w-0 px-4 pt-12 pb-24">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          <CopyPageButton contentRef={articleRef} />
        </div>
        <p className="mt-2 text-muted-foreground">{description}</p>

        <article ref={articleRef} className="mt-6 flex flex-col gap-10 text-[0.95rem] leading-7">
          {children}
        </article>

        <div className="mt-16 flex justify-between gap-4 border-t pt-6 font-medium">
          {prev && (
            <Link
              to={prev.to}
              aria-label={`${m.prev_page()}: ${prev.title}`}
              className="flex items-center gap-2 hover:text-primary"
            >
              <ArrowLeftIcon className="size-4" />
              {prev.title}
            </Link>
          )}
          {next && (
            <Link
              to={next.to}
              aria-label={`${m.next_page()}: ${next.title}`}
              className="ml-auto flex items-center gap-2 hover:text-primary"
            >
              {next.title}
              <ArrowRightIcon className="size-4" />
            </Link>
          )}
        </div>
      </main>

      <DocsToc items={toc} />
    </div>
  );
}
