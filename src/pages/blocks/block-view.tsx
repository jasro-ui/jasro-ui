import { buttonClass } from "@jasro/button.tsx";
import { Link, useNavigate } from "@tanstack/react-router";
import { XIcon } from "lucide-react";
import { Suspense, useEffect } from "react";

import { findPageOf } from "@/pages/blocks/blocks-list.ts";
import { blockPreviews, isFooter, wideBlocks } from "@/pages/blocks/blocks-preview.tsx";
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

  // В окне устройства страница открыта внутри сайта: тему там могут поменять
  useEffect(() => {
    function onStorage({ key, newValue }: StorageEvent) {
      if (key === "theme") document.documentElement.classList.toggle("dark", newValue !== "light");
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (window.self !== window.top) return;

    function onKeyDown(event: KeyboardEvent) {
      // Открытое окно или меню внутри блока Escape закрывает само, а перетаскивание отменяет.
      // В поле ввода Escape тоже нужен самому блоку
      if (
        event.key !== "Escape" ||
        (event.target as Element).closest("input, textarea") ||
        document.querySelector("[role=dialog], [role=menu], [data-dragging]")
      )
        return;
      void navigate(back);
    }

    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", onKeyDown, { capture: true });
  });

  return (
    <main className={mainClassName(id)}>
      <Suspense>
        <Preview full />
      </Suspense>
      <Link
        {...back}
        className={buttonClass({
          variant: "outline",
          size: "sm",
          // У sidebar-05 внизу справа поле для комментария: кнопка стоит рядом с сайдбаром
          className: `in-[.framed]:hidden fixed right-4 bottom-4 z-40 bg-background shadow-lg shadow-black/10 hover:bg-accent ${id === "sidebar-05" ? "sm:right-76" : ""}`,
        })}
      >
        <XIcon />
        {m.view_close()}
      </Link>
    </main>
  );
}

function mainClassName(id: string) {
  // Внизу место для кнопки «Закрыть», чтобы она не закрывала ссылки футера
  if (isFooter(id)) return "flex min-h-svh flex-col justify-end pb-14 in-[.framed]:pb-0";
  return wideBlocks.has(id)
    ? undefined
    : "flex min-h-svh flex-col items-center justify-center px-4 py-16";
}
