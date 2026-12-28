"use client";

import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const item = `inline-flex h-8 min-w-8 cursor-pointer items-center justify-center
  rounded-(--jasro-radius) border border-transparent px-1 text-sm font-medium text-fg tabular-nums
  transition-colors duration-(--jasro-speed-fast) hover:bg-soft focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none
  disabled:opacity-45 aria-[current=page]:border-line aria-[current=page]:bg-soft
  aria-disabled:pointer-events-none aria-disabled:opacity-45 pointer-coarse:h-10
  pointer-coarse:min-w-9`;

const defaultLabels = {
  nav: "Pages",
  previous: "Previous page",
  next: "Next page",
  page: (page: number) => `Page ${page}`,
};

export interface PaginationProps extends Omit<ComponentProps<"nav">, "children"> {
  /** The open page. The first one is 1. */
  page: number;
  /** How many pages there are. */
  count: number;
  onPageChange?: (page: number) => void;
  /** Turns the numbers into links, so a page has its own address. */
  getHref?: (page: number) => string;
  /** The texts for screen readers. */
  labels?: Partial<typeof defaultLabels>;
}

export function Pagination({
  page,
  count,
  onPageChange,
  getHref,
  labels,
  className,
  ...props
}: PaginationProps) {
  const text = { ...defaultLabels, ...labels };

  function link(target: number, label: string, content: ReactNode, disabled = false) {
    const shared = {
      "aria-label": label,
      "aria-current": target === page ? ("page" as const) : undefined,
      className: item,
      children: content,
    };
    if (!getHref) {
      return (
        <button
          type="button"
          disabled={disabled}
          onClick={() => target !== page && onPageChange?.(target)}
          {...shared}
        />
      );
    }
    if (disabled) return <a role="link" aria-disabled="true" {...shared} />;
    return (
      <a
        href={getHref(target)}
        onClick={(event: MouseEvent) => {
          // A click with Ctrl or the middle button opens a new tab, as with any link.
          if (!onPageChange || event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          if (target !== page) onPageChange(target);
        }}
        {...shared}
      />
    );
  }

  return (
    <nav aria-label={text.nav} className={className} {...props}>
      <ul className="flex flex-wrap items-center sm:gap-1">
        <li>{link(page - 1, text.previous, <Chevron className="rotate-180 rtl:rotate-0" />, page <= 1)}</li>
        {pagesAround(page, count).map(({ value, className }, index) => (
          <li key={value ?? `gap-${index}`} className={className}>
            {value === undefined ? (
              <span aria-hidden="true" className="inline-flex w-8 justify-center text-muted">
                …
              </span>
            ) : (
              link(value, text.page(value), value)
            )}
          </li>
        ))}
        <li>{link(page + 1, text.next, <Chevron className="rtl:rotate-180" />, page >= count)}</li>
      </ul>
    </nav>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={twMerge("size-4", className)}>
      <path
        d="m6 4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface Place {
  /** undefined is a gap between numbers. */
  value?: number;
  className?: string;
}

// A computer has seven places and a phone five. Their number stays the same,
// so the arrows do not move under the pointer.
function pagesAround(page: number, count: number): Place[] {
  const wide = middlePages(page, count, 7);
  const phone = middlePages(page, count, 5);

  const visible = (onWide: boolean, onPhone: boolean) => {
    if (onWide) return onPhone ? undefined : "max-sm:hidden";
    return "sm:hidden";
  };
  const places: Place[] = [];
  const addGap = (onWide: boolean, onPhone: boolean) => {
    if (onWide || onPhone) places.push({ className: visible(onWide, onPhone) });
  };

  if (count > 0) places.push({ value: 1 });
  addGap(wide.from > 2, phone.from > 2);
  for (let value = wide.from; value <= wide.to; value++) {
    places.push({ value, className: visible(true, value >= phone.from && value <= phone.to) });
  }
  addGap(wide.to < count - 1, phone.to < count - 1);
  if (count > 1) places.push({ value: count });
  return places;
}

/** The numbers between the first page and the last one. */
function middlePages(page: number, count: number, places: number) {
  const half = (places + 1) / 2;
  if (count <= places) return { from: 2, to: count - 1 };
  if (page <= half) return { from: 2, to: places - 2 };
  if (page > count - half) return { from: count - places + 3, to: count - 1 };
  return { from: page - half + 3, to: page + half - 3 };
}
