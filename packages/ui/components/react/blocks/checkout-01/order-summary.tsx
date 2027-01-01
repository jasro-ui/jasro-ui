import { Card } from "../../card";
import { Odometer } from "../../odometer";
import { Heading } from "../../typography";
import { type CartItem, sumOf } from "../cart";
import { formatPrice } from "../product-card";
import type { CheckoutOption } from "./order";

export interface OrderSummaryProps {
  items: CartItem[];
  /** Before it is chosen, there is only the sum of the products. */
  delivery?: CheckoutOption;
}

/** What is bought and how much it costs. */
export function OrderSummary({ items, delivery }: OrderSummaryProps) {
  const sum = sumOf(items);

  return (
    <Card className="grid gap-4 text-sm">
      <Heading level={2} size={4}>
        Your order
      </Heading>
      <ul className="grid gap-3">
        {items.map(({ id, title, text, price, count, image }) => (
          <li key={id} className="flex items-center gap-3">
            {image && (
              <img src={image} alt="" className="size-12 rounded-(--jasro-radius) object-cover" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{title}</p>
              <p className="text-muted">
                {text && `${text}, `}× {count}
              </p>
            </div>
            <span className="tabular-nums">{formatPrice(price * count)}</span>
          </li>
        ))}
      </ul>
      <dl aria-live="polite" className="grid gap-2 border-t border-line pt-4 tabular-nums">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Products</dt>
          <dd>
            <Odometer value={formatPrice(sum)} />
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Delivery</dt>
          <dd>
            <Odometer
              value={
                delivery ? (delivery.price ? formatPrice(delivery.price) : "Free") : "On the next step"
              }
            />
          </dd>
        </div>
        <div className="flex justify-between gap-4 pt-1 text-base font-semibold">
          <dt>Total</dt>
          <dd>
            <Odometer value={formatPrice(sum + (delivery?.price ?? 0))} />
          </dd>
        </div>
      </dl>
    </Card>
  );
}
