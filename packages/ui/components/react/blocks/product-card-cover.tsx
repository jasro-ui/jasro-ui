import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Heading } from "../typography";
import { type Product, ProductPicture } from "./product-card";

export interface ProductCardCoverProps
  extends Omit<ComponentProps<"article">, "children" | "title">, Product {}

/** The picture fills the card, the text stands on it. The whole card is one link. */
export function ProductCardCover({
  title,
  price,
  image,
  href,
  className,
  ...props
}: ProductCardCoverProps) {
  return (
    <article
      className={twMerge(
        "group/product relative isolate flex aspect-3/4 w-full items-end overflow-hidden rounded-(--jasro-radius-xl) has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary",
        className,
      )}
      {...props}
    >
      <ProductPicture src={image} className="absolute inset-0 -z-1 aspect-auto h-full" />
      {/* A shade over the picture keeps the white text readable. */}
      <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/80 via-black/30 via-40% to-transparent to-70%" />
      <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 p-4 text-white">
        <Heading level={3} size={4} className="text-white">
          <a href={href} className="after:absolute after:inset-0 focus-visible:outline-hidden">
            {title}
          </a>
        </Heading>
        <span className="text-sm tabular-nums">{price}</span>
      </div>
    </article>
  );
}
