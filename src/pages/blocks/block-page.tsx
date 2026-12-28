import { Heading, Text } from "@jasro/typography.tsx";
import { Link } from "@tanstack/react-router";
import { Maximize2Icon } from "lucide-react";

import { type PageLink, PageNav } from "@/components/page-nav.tsx";
import { blockCode } from "@/pages/blocks/blocks-code.ts";
import { type BlockItem, findBlock, getNeighbors } from "@/pages/blocks/blocks-list.ts";
import { blockPreviews, wideBlocks } from "@/pages/blocks/blocks-preview.tsx";
import { ComponentPreview } from "@/pages/docs/components/component-preview.tsx";
import { InstallCommand } from "@/pages/docs/platform/install-command.tsx";
import { m } from "@/paraglide/messages.js";

const linkTo = (block?: BlockItem): PageLink | undefined =>
  block && { title: block.title, to: "/blocks/$block", params: { block: block.id } };

/** Страница блока. Если у него несколько вариантов, они стоят друг под другом. */
export function BlockPage({ id }: { id: string }) {
  const { title, description, variants } = findBlock(id)!;
  const { prev, next } = getNeighbors(id);

  return (
    <main className="mx-auto w-full max-w-5xl min-w-0 px-4 pt-12 pb-24 sm:px-6">
      <Heading level={1}>{title}</Heading>
      <Text muted className="mt-2">
        {description}
      </Text>
      {variants ? (
        <div className="mt-12 grid gap-16">
          {variants.map((variant) => (
            <section key={variant.id} className="min-w-0">
              <Heading id={variant.id} className="scroll-mt-32 lg:scroll-mt-24">
                {variant.title}
              </Heading>
              <Text muted className="mt-1">
                {variant.description}
              </Text>
              <BlockCard id={variant.id} />
            </section>
          ))}
        </div>
      ) : (
        // У каждого блока своя карточка: открытая вкладка «Код» не переходит к соседнему
        <BlockCard key={id} id={id} />
      )}
      <PageNav prev={linkTo(prev)} next={linkTo(next)} />
    </main>
  );
}

/** Команда установки и живой пример во всю ширину, рядом его код. */
function BlockCard({ id }: { id: string }) {
  return (
    <div className="mt-6 grid min-w-0 gap-6">
      <InstallCommand name={id} />
      <ComponentPreview
        component={blockPreviews[id]!}
        // Так импорты понятны и тем, кто копирует код руками
        code={blockCode[id]!.replace(/"\.\.\/([\w-]+)"/g, '"@/components/ui/$1"')}
        hasHtml={false}
        action={
          <Link
            to="/view/$block"
            params={{ block: id }}
            className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2"
          >
            <Maximize2Icon className="size-4" />
            <span className="max-sm:sr-only">{m.view_open()}</span>
          </Link>
        }
        previewClassName={wideBlocks.has(id) ? "" : "px-4 py-12 sm:py-20"}
      />
    </div>
  );
}
