import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Heading } from "../typography";

export interface CatalogSectionsProps extends Omit<ComponentProps<"section">, "children"> {
  /** The first one is larger than the others. Three or five look best. */
  sections: { title: string; text: string; image: string; href: string }[];
}

/** The way into a shop: large pictures that lead to its sections. */
export function CatalogSections({ sections, className, ...props }: CatalogSectionsProps) {
  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-6", className)} {...props}>
      <Heading level={2}>Where to start</Heading>
      <ul className="grid gap-4 @xl:grid-cols-2 @3xl:grid-cols-4">
        {sections.map(({ title, text, image, href }) => (
          <li
            key={href}
            className="group/section relative isolate flex min-h-52 items-end overflow-hidden rounded-(--jasro-radius-xl) p-5 text-white first:min-h-72 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary @xl:first:col-span-2 @3xl:first:row-span-2"
          >
            <img
              src={image}
              alt=""
              className="absolute inset-0 -z-1 size-full object-cover transition-transform duration-(--jasro-speed-slow) ease-(--jasro-ease) group-hover/section:scale-103 motion-reduce:transition-none"
            />
            {/* A shade over the picture keeps the white text readable. */}
            <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/85 via-black/40 to-transparent to-80%" />
            <div>
              <a
                href={href}
                className="font-semibold after:absolute after:inset-0 focus-visible:outline-hidden"
              >
                {title}
              </a>
              <p className="mt-1 text-sm text-white/85">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
