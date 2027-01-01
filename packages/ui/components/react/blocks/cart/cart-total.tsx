import { buttonClass } from "../../button";
import { Odometer } from "../../odometer";
import { formatPrice } from "../product-card";
import { type CartItem, sumOf } from "./items";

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
            <Odometer value={formatPrice(sumOf(items))} />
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
