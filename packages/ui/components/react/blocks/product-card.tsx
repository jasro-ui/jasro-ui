"use client";

import { type ComponentProps, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button, type ButtonProps } from "../button";
import { NumberInput } from "../number-input";
import { Rating } from "../rating";
import { Text } from "../typography";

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

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** 24 is "$24.00". Put your own language and currency above. */
export const formatPrice = (price: number) => money.format(price);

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

export interface ProductRatingProps extends Omit<ComponentProps<"div">, "children"> {
  rating?: number;
  reviews?: number;
}

/** Stars and the number of reviews. Nothing for a new product that nobody has marked yet. */
export function ProductRating({ rating, reviews, className, ...props }: ProductRatingProps) {
  if (!rating) return null;

  return (
    <div className={twMerge("flex items-center gap-1.5 text-xs text-muted", className)} {...props}>
      <Rating readOnly size="sm" value={rating} />
      {reviews !== undefined && (
        <span className="tabular-nums">
          {reviews}
          <span className="sr-only"> reviews</span>
        </span>
      )}
    </div>
  );
}

/** The name of the product stands next to the picture, so screen readers skip the picture itself. */
export function ProductPicture({ className, ...props }: Omit<ComponentProps<"img">, "alt">) {
  return (
    <div
      className={twMerge(
        "aspect-square w-full overflow-hidden rounded-(--jasro-radius-xl) bg-surface",
        className,
      )}
    >
      <img
        alt=""
        loading="lazy"
        className="size-full object-cover transition-transform duration-(--jasro-speed-slow) ease-(--jasro-ease) group-hover/product:scale-103 motion-reduce:transition-none"
        {...props}
      />
    </div>
  );
}

export interface AddToCartProps extends Omit<ButtonProps, "children" | "title" | "onClick"> {
  /** The name of the product, for screen readers: there may be many such buttons on a page. */
  title: string;
  onAdd?: () => void | Promise<void>;
}

/** The button waits for your server, then says for two seconds that the product is added. */
export function AddToCart({ title, onAdd, className, ...props }: AddToCartProps) {
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2000);
    return () => clearTimeout(timer);
  }, [added]);

  async function add() {
    setError("");
    setLoading(true);
    try {
      await onAdd?.();
      setAdded(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    // Above the link that covers the whole card
    <div className={twMerge("relative z-1 grid gap-1.5", className)}>
      <Button loading={loading} onClick={add} {...props}>
        {added ? "Added" : "Add to cart"}
        <span className="sr-only">: {title}</span>
      </Button>
      <span role="status" className="sr-only">
        {added && `${title} is in the cart`}
      </span>
      <Text role="alert" size="sm" className="text-danger empty:hidden">
        {error}
      </Text>
    </div>
  );
}

export interface CounterProps {
  /** What is counted, for screen readers. */
  title: string;
  value: number;
  max?: number;
  onChange: (value: number) => void;
}

/** How many things to take: a number between two buttons. */
export function Counter({ title, value, max = 10, onChange }: CounterProps) {
  return (
    <NumberInput
      aria-label={`Number: ${title}`}
      min={1}
      max={max}
      value={value}
      // While the field is empty, the old number stays.
      onValueChange={(next) => next !== null && onChange(next)}
      className="relative z-1 w-24 pointer-coarse:w-30"
    />
  );
}
