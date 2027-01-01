"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Text } from "../typography";
import { AddToCart } from "./product-card/add-to-cart";
import { ProductPicture } from "./product-card/product-picture";
import { ProductRating } from "./product-card/product-rating";

export { AddToCart, type AddToCartProps } from "./product-card/add-to-cart";
export { Counter, type CounterProps } from "./product-card/counter";
export { formatPrice } from "./product-card/format-price";
export { ProductPicture } from "./product-card/product-picture";
export { ProductRating, type ProductRatingProps } from "./product-card/product-rating";

export interface Product {
  title: string;
  /** Ready for people, with the currency: "$24". */
  price: string;
  /** The address of the picture. */
  image: string;
  /** The page of the product. */
  href: string;
}

export interface ProductCardProps
  extends Omit<ComponentProps<"article">, "children" | "title">, Product {
  /** The average mark, from 0 to 5. Without it there are no stars. */
  rating?: number;
  /** How many people gave it. */
  reviews?: number;
  /** Put the product into the cart here. Throw an Error to show its text under the button. */
  onAdd?: () => void | Promise<void>;
}

/** A picture, a name, a price and a button. A click anywhere else opens the page of the product. */
export function ProductCard({
  title,
  price,
  image,
  href,
  rating,
  reviews,
  onAdd,
  className,
  ...props
}: ProductCardProps) {
  return (
    <article
      className={twMerge("group/product relative flex w-full flex-col gap-3 text-fg", className)}
      {...props}
    >
      <ProductPicture src={image} />
      <div className="grid gap-0.5">
        <Text size="sm" className="font-medium">
          <a
            href={href}
            className="rounded-(--jasro-radius-sm) after:absolute after:inset-0 after:rounded-(--jasro-radius-xl) focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
          >
            {title}
          </a>
        </Text>
        <Text size="sm" muted className="tabular-nums">
          {price}
        </Text>
        <ProductRating rating={rating} reviews={reviews} className="mt-1" />
      </div>
      <AddToCart variant="outline" title={title} onAdd={onAdd} className="mt-auto" />
    </article>
  );
}
