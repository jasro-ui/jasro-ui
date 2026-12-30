"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Select, SelectItem } from "../select";
import { Heading, Text } from "../typography";
import { formatPrice, ProductCard } from "./product-card";
import { Card } from "../card";

export interface CatalogProduct {
  title: string;
  price: number;
  image: string;
  href: string;
  /** The section of the shop: "Kitchen". */
  kind: string;
}

export interface CatalogProps extends Omit<ComponentProps<"section">, "children"> {
  products: CatalogProduct[];
  onAdd?: (product: CatalogProduct) => void | Promise<void>;
}

const orders: Record<string, (a: CatalogProduct, b: CatalogProduct) => number> = {
  "New first": () => 0,
  "Cheap first": (a, b) => a.price - b.price,
  "Expensive first": (a, b) => b.price - a.price,
};

/** All the products of a shop. The buyer chooses their order. */
export function Catalog({ products, onAdd, className, ...props }: CatalogProps) {
  const [order, setOrder] = useState("New first");

  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-6", className)} {...props}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading level={2}>All products</Heading>
          <Text size="sm" muted>
            {products.length} things
          </Text>
        </div>
        <Select
          aria-label="Order"
          value={order}
          onValueChange={(next) => next && setOrder(next)}
          className="w-44"
        >
          {Object.keys(orders).map((title) => (
            <SelectItem key={title} value={title}>
              {title}
            </SelectItem>
          ))}
        </Select>
      </div>
      <CatalogGrid products={[...products].sort(orders[order])} onAdd={onAdd} />
    </section>
  );
}

/** Products in rows: two on a phone, three or more on a wide screen. */
export function CatalogGrid({ products, onAdd }: Pick<CatalogProps, "products" | "onAdd">) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 @2xl:grid-cols-3">
      {products.map((product) => (
        <li key={product.href} className="grid">
          <ProductCard
            title={product.title}
            price={formatPrice(product.price)}
            image={product.image}
            href={product.href}
            onAdd={() => onAdd?.(product)}
          />
        </li>
      ))}
    </ul>
  );
}

/** What to show when no product fits. */
export function CatalogNothing({ children }: ComponentProps<"div">) {
  return (
    <Card className="grid justify-items-center gap-4 border-dashed bg-transparent px-4 py-16 text-center">
      <Text muted>Nothing fits. Try to change what you are looking for.</Text>
      {children}
    </Card>
  );
}
