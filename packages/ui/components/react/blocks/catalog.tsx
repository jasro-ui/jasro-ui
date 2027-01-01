"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Select, SelectItem } from "../select";
import { Heading, Text } from "../typography";
import { CatalogGrid } from "./catalog/catalog-grid";
import type { CatalogProduct } from "./catalog/product";

export { CatalogGrid, type CatalogGridProps } from "./catalog/catalog-grid";
export { CatalogNothing } from "./catalog/catalog-nothing";
export type { CatalogProduct } from "./catalog/product";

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
