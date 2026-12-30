import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { Heading, Text, TextLink } from "../typography";
import { Counter, formatPrice } from "./product-card";

export interface CartItem {
  id: string;
  title: string;
  /** The color, the size and so on. */
  text?: string;
  /** For one thing. */
  price: number;
  count: number;
  image: string;
  href: string;
}

export interface CartProps extends Omit<ComponentProps<"section">, "children"> {
  items: CartItem[];
  onCountChange?: (id: string, count: number) => void;
  onRemove?: (id: string) => void;
  checkoutHref?: string;
}

/** A page with the cart: things on the left, the sum on the right. The list itself lives in your app. */
export function Cart({
  items,
  onCountChange,
  onRemove,
  checkoutHref = "/checkout",
  className,
  ...props
}: CartProps) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <Heading level={2}>Cart</Heading>
      <div className="mt-6 grid items-start gap-8 @3xl:grid-cols-[1fr_20rem]">
        <CartList items={items} onCountChange={onCountChange} onRemove={onRemove} />
        <Card>
          <CartTotal items={items} checkoutHref={checkoutHref} />
        </Card>
      </div>
    </section>
  );
}

export const sumOf = (items: CartItem[]) =>
  items.reduce((sum, { price, count }) => sum + price * count, 0);

export type CartListProps = Pick<CartProps, "items" | "onCountChange" | "onRemove">;

/** The things themselves. */
export function CartList({ items, onCountChange, onRemove }: CartListProps) {
  if (items.length === 0) return <Text muted>There is nothing in the cart yet.</Text>;

  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map(({ id, title, text, price, count, image, href }) => (
        <li key={id} className="grid grid-cols-[5rem_1fr] gap-4 py-4">
          <img
            src={image}
            alt=""
            className="aspect-square w-full rounded-(--jasro-radius) object-cover"
          />
          <div className="grid gap-3">
            <div className="flex items-start justify-between gap-4 text-sm">
              <div>
                <TextLink
                  href={href}
                  variant="hover" className="font-medium"
                >
                  {title}
                </TextLink>
                {text && <p className="mt-1 text-muted">{text}</p>}
              </div>
              <span className="font-medium tabular-nums">{formatPrice(price * count)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <Counter
                title={title}
                value={count}
                onChange={(next) => onCountChange?.(id, next)}
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onRemove?.(id)}
                className="-mr-2.5 text-muted hover:text-fg"
              >
                Remove
                <span className="sr-only">: {title}</span>
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export interface CartTotalProps {
  items: CartItem[];
  checkoutHref: string;
}

/** The sum and the button. The price of delivery is known only after the address. */
export function CartTotal({ items, checkoutHref }: CartTotalProps) {
  return (
    <div className="grid gap-4">
      <dl className="grid gap-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Delivery</dt>
          <dd>After the address</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-line pt-3 text-base font-semibold">
          <dt>Total</dt>
          <dd aria-live="polite" className="tabular-nums">
            {formatPrice(sumOf(items))}
          </dd>
        </div>
      </dl>
      {items.length > 0 && (
        <a href={checkoutHref} className={buttonClass({ size: "xl" })}>
          Check out
        </a>
      )}
    </div>
  );
}
