import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Empty } from "../empty";
import { Heading } from "../typography";
import { type Product, ProductCard } from "./product-card";

export interface CartEmptyProps extends Omit<ComponentProps<"section">, "children"> {
  shopHref?: string;
  /** Up to four products, for example the ones that are bought most often. */
  products?: Product[];
  onAdd?: (product: Product) => void | Promise<void>;
}

/** What to show when there is nothing in the cart: a way back to the shop and a few ideas. */
export function CartEmpty({
  shopHref = "/shop",
  products = [],
  onAdd,
  className,
  ...props
}: CartEmptyProps) {
  return (
    <section className={twMerge("@container w-full max-w-4xl", className)} {...props}>
      <Empty
        level={2}
        icon={
          <svg viewBox="0 0 16 16" fill="none">
            <path
              d="M4.75 5.5h6.5l.75 8H4zM6 7V4.25a2 2 0 0 1 4 0V7"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        title="The cart is empty"
        text="Things you choose will wait for you here."
      >
        <a href={shopHref} className={buttonClass()}>
          Go to the shop
        </a>
      </Empty>
      {products.length > 0 && (
        <div className="mt-16 grid gap-6">
          <Heading level={3}>People often buy</Heading>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 @3xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.href} {...product} onAdd={() => onAdd?.(product)} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
