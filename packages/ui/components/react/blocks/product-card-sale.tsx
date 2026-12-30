"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Button } from "../button";
import { Text } from "../typography";
import { AddToCart, type ProductCardProps, ProductPicture, ProductRating } from "./product-card";

export interface ProductCardSaleProps extends ProductCardProps {
  oldPrice: string;
  /** A short label on the picture, for example "−20%". */
  label: string;
  /** How many are left. Show it only when there are really few. */
  left?: number;
  defaultLiked?: boolean;
  onLike?: (liked: boolean) => void;
}

/** With the old price, a label and a heart to save the product for later. */
export function ProductCardSale({
  title,
  price,
  oldPrice,
  label,
  left,
  image,
  href,
  rating,
  reviews,
  defaultLiked = false,
  onLike,
  onAdd,
  className,
  ...props
}: ProductCardSaleProps) {
  const [liked, setLiked] = useState(defaultLiked);

  return (
    <article
      className={twMerge("group/product relative flex w-full flex-col gap-3 text-fg", className)}
      {...props}
    >
      <div className="relative">
        <ProductPicture src={image} />
        <Badge className="absolute top-3 left-3">{label}</Badge>
        <Button
          variant="outline"
          iconOnly
          aria-label={`Save for later: ${title}`}
          aria-pressed={liked}
          onClick={() => {
            setLiked(!liked);
            onLike?.(!liked);
          }}
          className="absolute top-2 right-2 z-1 rounded-full bg-bg not-disabled:hover:bg-surface"
        >
          <svg
            viewBox="0 0 16 16"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 13.5S2 10 2 6a3.1 3.1 0 0 1 6-1.1A3.1 3.1 0 0 1 14 6c0 4-6 7.5-6 7.5Z" />
          </svg>
        </Button>
      </div>
      <div className="grid gap-0.5">
        <Text size="sm" className="font-medium">
          <a
            href={href}
            className="rounded-(--jasro-radius-sm) after:absolute after:inset-0 after:rounded-(--jasro-radius-xl) focus-visible:outline-hidden focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
          >
            {title}
          </a>
        </Text>
        <p className="flex flex-wrap items-baseline gap-x-2 text-sm tabular-nums">
          <span className="sr-only">New price:</span>
          <span className="font-semibold">{price}</span>
          <span className="sr-only">Old price:</span>
          <s className="text-muted">{oldPrice}</s>
        </p>
        <ProductRating rating={rating} reviews={reviews} className="mt-1" />
        {left !== undefined && (
          <Text size="sm" muted>
            Only {left} left
          </Text>
        )}
      </div>
      <AddToCart title={title} onAdd={onAdd} className="mt-auto" />
    </article>
  );
}
