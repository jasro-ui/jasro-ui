import { useEffect, useState } from "react";

import { m } from "@/paraglide/messages.js";

export interface TocItem {
  id: string;
  title: string;
}

/** Нижняя граница липкой шапки с запасом: заголовок выше неё считается текущим. */
const ACTIVE_OFFSET = 120;

function useActiveHeading(items: TocItem[]) {
  const [activeId, setActiveId] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    function update() {
      const { scrollHeight } = document.documentElement;
      const atBottom =
        window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2;
      const isPassed = ({ id }: TocItem) => {
        const heading = document.getElementById(id);
        return !!heading && heading.getBoundingClientRect().top <= ACTIVE_OFFSET;
      };

      let active = items.findLast(isPassed) ?? items[0];
      if (atBottom) {
        // Нижние разделы не доезжают до шапки: выбираем тот, на который перешли по якорю
        const target = items.find(({ id }) => `#${id}` === window.location.hash);
        active = target && !isPassed(target) ? target : items.at(-1)!;
      }
      setActiveId(active?.id);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [items]);

  return activeId;
}

export function DocsToc({ items }: { items: TocItem[] }) {
  const activeId = useActiveHeading(items);

  return (
    <aside className="sticky top-16 hidden h-[calc(100svh-4rem)] flex-col gap-8 overflow-y-auto px-6 pt-8 pb-8 xl:flex">
      <nav aria-label={m.toc_title()} className="px-6 text-[0.8rem]">
        <h2 className="pb-4 text-xs font-medium text-muted-foreground">{m.toc_title()}</h2>
        <ul className="flex flex-col gap-2">
          {items.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === activeId ? "location" : undefined}
                className="text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:font-medium aria-[current=location]:text-foreground"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
