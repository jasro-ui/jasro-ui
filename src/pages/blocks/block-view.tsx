import { buttonClass } from "@jasro/button.tsx";
import { Link, useNavigate } from "@tanstack/react-router";
import { XIcon } from "lucide-react";
import { useEffect } from "react";

import { findPageOf } from "@/pages/blocks/blocks-list.ts";
import { blockPreviews, wideBlocks } from "@/pages/blocks/blocks-preview.tsx";
import { m } from "@/paraglide/messages.js";

/** Блок на весь экран, как настоящая страница: без шапки и сайдбара. */
export function BlockView({ id }: { id: string }) {
  const Preview = blockPreviews[id]!;
  const navigate = useNavigate();
  const page = findPageOf(id)!;
  // На странице с вариантами возвращаемся к тому, который смотрели
  const back = {
    to: "/blocks/$block",
    params: { block: page.id },
    hash: page.variants && id,
  } as const;

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // Открытое окно или меню внутри блока Escape закрывает само
      if (event.key !== "Escape" || document.querySelector("[role=dialog], [role=menu]")) return;
      void navigate(back);
    }

    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", onKeyDown, { capture: true });
  });

  return (
    <main
      className={
        wideBlocks.has(id) ? "" : "flex min-h-svh flex-col items-center justify-center px-4 py-16"
      }
    >
      <Preview full />
      <Link
        {...back}
        className={buttonClass({
          variant: "outline",
          size: "sm",
          className:
            "fixed right-4 bottom-4 z-40 bg-background shadow-lg shadow-black/10 hover:bg-accent",
        })}
      >
        <XIcon />
        {m.view_close()}
      </Link>
    </main>
  );
}
