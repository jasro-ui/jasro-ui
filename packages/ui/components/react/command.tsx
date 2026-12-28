"use client";

import { Autocomplete as Base } from "@base-ui/react/autocomplete";
import {
  Children,
  cloneElement,
  type ComponentProps,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";

const root = `flex min-h-0 w-full flex-col overflow-hidden rounded-(--jasro-radius-xl) border
  border-line bg-bg text-sm text-fg`;

const input = `h-11 w-full min-w-0 bg-transparent text-sm text-fg outline-hidden placeholder:text-muted
  pointer-coarse:text-base`;

const item = `flex min-h-9 w-full cursor-pointer items-center gap-2.5 rounded-(--jasro-radius) px-2.5
  py-1.5 text-left outline-hidden select-none data-disabled:cursor-not-allowed
  data-disabled:opacity-45 pointer-coarse:min-h-11 [:where(&_svg)]:size-4 [:where(&_svg)]:shrink-0
  [:where(&_svg)]:text-muted [:where(&>kbd)]:ml-auto`;

// One bar for the whole list: it slides to the item under the pointer or the arrow keys.
const highlight = "absolute inset-x-0 top-0 -z-1 rounded-(--jasro-radius) bg-soft opacity-0";

const highlightMotion =
  "transition-[translate,height,opacity] duration-(--jasro-speed-fast) ease-out motion-reduce:transition-none";

export interface CommandProps extends Omit<ComponentProps<"div">, "onChange"> {
  /** CommandItem and CommandGroup elements. */
  children: ReactNode;
  placeholder?: string;
  /** What to show when nothing matches. */
  empty?: ReactNode;
  /** The name of the list for screen readers. The placeholder is used without it. */
  label?: string;
  /** The highlight slides between the items. */
  animated?: boolean;
}

/** A field and a list under it: type to filter, arrow keys to move, Enter to run. */
export function Command({
  children,
  placeholder,
  empty = "Nothing found",
  label = placeholder,
  animated = true,
  className,
  ...props
}: CommandProps) {
  const [query, setQuery] = useState("");
  const found = filterItems(children, normalize(query));

  return (
    <Base.Root
      inline
      open
      mode="none"
      autoHighlight="always"
      keepHighlight
      value={query}
      onValueChange={(value, { reason }) => {
        // Base UI also writes the chosen item into the field, but a command only runs.
        if (reason !== "item-press") setQuery(value);
      }}
    >
      <div className={twMerge(root, className)} {...props}>
        <div className="flex shrink-0 items-center gap-2.5 border-b border-line px-4">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 text-muted">
            <path
              d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10ZM10.5 10.5 14 14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <Base.Input
            aria-label={label}
            placeholder={placeholder}
            spellCheck={false}
            className={input}
          />
        </div>
        <div className="max-h-80 min-h-0 scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5">
          <Base.List aria-label={label} className="relative isolate">
            {found.map(({ element }) => element)}
            <Highlight animated={animated} />
          </Base.List>
          <div role="status">
            {found.length === 0 && (
              <div className="px-4 py-8 text-center text-muted wrap-anywhere">{empty}</div>
            )}
          </div>
        </div>
      </div>
    </Base.Root>
  );
}

export interface CommandItemProps extends Omit<ComponentProps<typeof Base.Item>, "className" | "value"> {
  /** The name to search by. */
  value: string;
  /** More words to find the item by: synonyms, another language. */
  keywords?: string;
  className?: string;
}

/** onClick works for a click and for Enter. For a link pass render={<a href="..." />}. */
export function CommandItem({ keywords: _, className, ...props }: CommandItemProps) {
  return <Base.Item className={twMerge(item, className)} {...props} />;
}

export interface CommandGroupProps {
  /** The name above the group. */
  label: ReactNode;
  children: ReactNode;
}

export function CommandGroup({ label, children }: CommandGroupProps) {
  return (
    <Base.Group className="not-first:mt-1.5">
      <Base.GroupLabel className="px-2.5 pt-2 pb-1 text-xs font-medium text-muted">
        {label}
      </Base.GroupLabel>
      {children}
    </Base.Group>
  );
}

function Highlight({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current?.parentElement) return;
    const bar: HTMLElement = ref.current;
    const list: HTMLElement = ref.current.parentElement;

    function move() {
      const target = list.querySelector<HTMLElement>("[data-highlighted]");
      if (!target) {
        bar.style.opacity = "0";
        return;
      }
      // A hidden bar appears in place, only a visible one slides.
      const appears = bar.style.opacity !== "1";
      if (appears) bar.style.transition = "none";
      bar.style.translate = `0 ${target.offsetTop}px`;
      bar.style.height = `${target.offsetHeight}px`;
      if (appears) {
        bar.getBoundingClientRect();
        bar.style.transition = "";
      }
      bar.style.opacity = "1";
    }

    move();
    const observer = new MutationObserver(move);
    observer.observe(list, {
      subtree: true,
      childList: true,
      attributeFilter: ["data-highlighted"],
    });
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} aria-hidden="true" className={twMerge(highlight, animated && highlightMotion)} />;
}

// Lower case without accents, so "cafe" finds "Café".
const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

/** The lower the number, the higher the item. Infinity means that it does not match. */
function rank(name: string, keywords: string, query: string) {
  if (name.startsWith(query)) return 0;
  if (name.includes(query)) return 1;
  if (` ${keywords}`.includes(` ${query}`)) return 2;
  const text = `${name} ${keywords}`;
  return query.split(/\s+/).every((word) => text.includes(word)) ? 3 : Infinity;
}

interface Found {
  element: ReactElement;
  order: number;
}

// Keeps the items that match, the best ones first. Items and groups must be written right inside
// Command (map is fine), not hidden inside another component.
function filterItems(children: ReactNode, query: string): Found[] {
  return Children.toArray(children)
    .flatMap((child): Found[] => {
      if (!isValidElement<{ value?: string; keywords?: string; children?: ReactNode }>(child)) {
        return [];
      }
      const { value, keywords = "", children: content } = child.props;
      if (value !== undefined) {
        return [{ element: child, order: rank(normalize(value), normalize(keywords), query) }];
      }
      const inside = filterItems(content, query);
      if (inside.length === 0) return [];
      const elements = inside.map(({ element }) => element);
      return [{ element: cloneElement(child, undefined, elements), order: inside[0]!.order }];
    })
    .filter(({ order }) => order < Infinity)
    .sort((a, b) => a.order - b.order);
}
