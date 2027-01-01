import { Button } from "../../button";
import { Odometer } from "../../odometer";
import { Text, TextLink } from "../../typography";
import { Counter, formatPrice } from "../product-card";
import type { CartItem } from "./items";

export interface CartListProps {
  items: CartItem[];
  onCountChange?: (id: string, count: number) => void;
  onRemove?: (id: string) => void;
}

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
              <Odometer value={formatPrice(price * count)} className="font-medium" />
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
