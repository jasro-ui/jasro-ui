import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Card } from "../card";
import { Heading } from "../typography";
import { CartList } from "./cart/cart-list";
import { CartTotal } from "./cart/cart-total";
import type { CartItem } from "./cart/items";

export { CartList, type CartListProps } from "./cart/cart-list";
export { CartTotal, type CartTotalProps } from "./cart/cart-total";
export { type CartItem, sumOf } from "./cart/items";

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
