import { Badge } from "@jasro/badge.tsx";
import { Link, type LinkProps } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

export interface SidebarItem extends Pick<LinkProps, "to" | "params"> {
  title: string;
  /** Рядом с названием появится метка New. */
  isNew?: boolean;
}

export interface SidebarGroup {
  title: string;
  items: SidebarItem[];
}

export function Sidebar({ label, groups }: { label: string; groups: SidebarGroup[] }) {
  return (
    // Линия справа растворяется к началу и концу
    <aside className="sticky top-16 hidden h-[calc(100svh-4rem)] after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-linear-to-b after:from-transparent after:via-border after:to-transparent lg:block">
      {/* Полосы прокрутки не видно, вместо неё список размыт у краёв */}
      <nav
        aria-label={label}
        className="relative isolate flex h-full [scrollbar-width:none] flex-col gap-8 overflow-y-auto mask-[linear-gradient(transparent,black_3rem,black_calc(100%-3rem),transparent)] px-6 pt-12 pb-12"
      >
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="px-2 pb-3 text-sm font-semibold">{group.title}</h2>
            <ul className="flex flex-col items-start gap-0.5">
              {group.items.map(({ title, to, params, isNew }) => (
                <li key={title}>
                  <Link
                    to={to}
                    params={params}
                    className="flex h-8 items-center gap-2 rounded-lg px-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
                  >
                    {title}
                    {isNew && <Badge variant="soft">New</Badge>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Highlight />
      </nav>
    </aside>
  );
}

/**
 * Бледная подсветка: скользит к ссылке под мышью или в фокусе, а потом возвращается к открытой
 * странице и прячется под её отметкой.
 */
function Highlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current!;
    const list = bar.parentElement!;
    let pointed: HTMLElement | null = null;

    function move() {
      const target = pointed ?? list.querySelector<HTMLElement>("a[aria-current=page]");
      if (!target) {
        bar.style.opacity = "0";
        return;
      }
      // Невидимая подсветка появляется сразу на месте, скользит только видимая
      const appears = bar.style.opacity !== "1";
      if (appears) bar.style.transition = "none";
      bar.style.translate = `${target.offsetLeft}px ${target.offsetTop}px`;
      bar.style.width = `${target.offsetWidth}px`;
      bar.style.height = `${target.offsetHeight}px`;
      if (appears) {
        bar.getBoundingClientRect();
        bar.style.transition = "";
      }
      bar.style.opacity = "1";
    }

    function point(event: Event) {
      const link = (event.target as Element).closest("a");
      if (!link || (event.type === "focusin" && !link.matches(":focus-visible"))) return;
      pointed = link;
      move();
    }

    function leave() {
      pointed = null;
      move();
    }

    move();
    // Со своим шрифтом ширина ссылок другая
    void document.fonts.ready.then(move);

    const observer = new MutationObserver(move);
    observer.observe(list, { subtree: true, attributeFilter: ["aria-current"] });
    list.addEventListener("pointerover", point);
    list.addEventListener("focusin", point);
    list.addEventListener("pointerleave", leave);
    list.addEventListener("focusout", leave);
    return () => {
      observer.disconnect();
      list.removeEventListener("pointerover", point);
      list.removeEventListener("focusin", point);
      list.removeEventListener("pointerleave", leave);
      list.removeEventListener("focusout", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute top-0 left-0 -z-1 rounded-lg bg-accent/50 opacity-0 transition-[translate,width,height,opacity] duration-200 ease-out motion-reduce:transition-none"
    />
  );
}
