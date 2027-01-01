import { twMerge } from "tailwind-merge";
import { Button, buttonClass } from "../button";
import { Odometer } from "../odometer";
import { Table } from "../table";
import { Heading, Text, TextLink } from "../typography";
import { type CartProps, sumOf } from "./cart";
import { Counter, formatPrice } from "./product-card";

/** For big orders: many things are easy to compare. On a phone the table scrolls sideways. */
export function CartTable({
  items,
  onCountChange,
  onRemove,
  checkoutHref = "/checkout",
  className,
  ...props
}: CartProps) {
  return (
    <section className={twMerge("grid w-full max-w-4xl gap-6", className)} {...props}>
      <Heading level={2}>Your order</Heading>
      {items.length === 0 ? (
        <Text muted>There is nothing in the cart yet.</Text>
      ) : (
        <>
          <Table className="relative min-w-0">
            <thead>
              <tr>
                <th>Product</th>
                <th className="text-right">Price</th>
                <th>Number</th>
                <th className="text-right">Sum</th>
                <th>
                  <span className="sr-only">Remove</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ id, title, text, price, count, image, href }) => (
                <tr key={id}>
                  <td>
                    <div className="flex min-w-44 items-center gap-3">
                      <img
                        src={image}
                        alt=""
                        className="size-12 rounded-(--jasro-radius-sm) object-cover"
                      />
                      <div>
                        <TextLink
                          href={href}
                          variant="hover" className="font-medium"
                        >
                          {title}
                        </TextLink>
                        {text && <p className="text-muted">{text}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="text-right text-muted tabular-nums">{formatPrice(price)}</td>
                  <td>
                    <Counter
                      title={title}
                      value={count}
                      onChange={(next) => onCountChange?.(id, next)}
                    />
                  </td>
                  <td className="text-right font-medium tabular-nums">
                    <Odometer value={formatPrice(price * count)} />
                  </td>
                  <td className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconOnly
                      aria-label={`Remove: ${title}`}
                      onClick={() => onRemove?.(id)}
                      className="text-muted hover:text-fg"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M4 4l8 8M12 4l-8 8" />
                      </svg>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-3">
            <p className="font-semibold tabular-nums" aria-live="polite">
              Total: <Odometer value={formatPrice(sumOf(items))} />
            </p>
            <a href={checkoutHref} className={buttonClass({ size: "lg" })}>
              Check out
            </a>
          </div>
        </>
      )}
    </section>
  );
}
