"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Text } from "../typography";
import { AddToCart, Counter, type Product, type ProductCardProps, ProductPicture, ProductRating } from "./product-card";

export interface ProductCardRowProps extends Product, Omit<ProductCardProps, "onAdd"> {
  text: string;
  /** The largest number one can take. */
  max?: number;
  /** Throw an Error to show its text under the button. */
  onAdd?: (count: number) => void | Promise<void>;
}

/** For a list: the picture on the left, the number of things and the button on the right. */
export function ProductCardRow({
  title,
  text,
  price,
  image,
  href,
  rating,
  reviews,
  max = 10,
  onAdd,
  className,
  ...props
}: ProductCardRowProps) {
  const [count, setCount] = useState(1);

  return (
    <article className={twMerge("@container w-full text-fg", className)} {...props}>
      <div className="group/product relative grid grid-cols-[5rem_1fr] items-center gap-4 @lg:grid-cols-[6rem_1fr_auto]">
        <ProductPicture src={image} className="rounded-(--jasro-radius)" />
        <div className="grid gap-0.5">
          <Text size="sm" className="font-medium">
            <a
              href={href}
              className="rounded-(--jasro-radius-sm) after:absolute after:inset-0 after:rounded-(--jasro-radius) focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
            >
              {title}
            </a>
          </Text>
          <Text size="sm" muted>
            {text}
          </Text>
          <ProductRating rating={rating} reviews={reviews} className="mt-1" />
          <p className="mt-1 text-sm font-semibold tabular-nums">{price}</p>
        </div>
        <div className="col-span-full flex items-start gap-2 @lg:col-span-1">
          <Counter title={title} value={count} max={max} onChange={setCount} />
          <AddToCart
            title={title}
            onAdd={() => onAdd?.(count)}
            className="min-w-28 flex-1 @lg:flex-none"
          />
        </div>
      </div>
    </article>
  );
}
