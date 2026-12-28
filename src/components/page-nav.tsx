import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";

import { m } from "@/paraglide/messages.js";

export interface PageLink extends Pick<LinkProps, "to" | "params"> {
  title: string;
}

/** Ссылки на соседние страницы под статьёй. */
export function PageNav({ prev, next }: { prev?: PageLink; next?: PageLink }) {
  return (
    <div className="mt-16 flex justify-between gap-4 border-t pt-6 font-medium">
      {prev && (
        <Link
          to={prev.to}
          params={prev.params}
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
          params={next.params}
          aria-label={`${m.next_page()}: ${next.title}`}
          className="ml-auto flex items-center gap-2 hover:text-primary"
        >
          {next.title}
          <ArrowRightIcon className="size-4" />
        </Link>
      )}
    </div>
  );
}
