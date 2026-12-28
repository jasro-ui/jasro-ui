import { Heading, Text } from "@jasro/typography.tsx";
import { type ReactNode, useRef } from "react";

import { type PageLink, PageNav } from "@/components/page-nav.tsx";
import { CopyPageButton } from "@/pages/docs/components/copy-page-button.tsx";
import { DocsToc, type TocItem } from "@/pages/docs/components/docs-toc.tsx";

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
          <Heading level={1}>{title}</Heading>
          <CopyPageButton contentRef={articleRef} />
        </div>
        <Text muted className="mt-2">
          {description}
        </Text>

        <article ref={articleRef} className="mt-6 flex flex-col gap-10">
          {children}
        </article>

        <PageNav prev={prev} next={next} />
      </main>

      <DocsToc items={toc} />
    </div>
  );
}
