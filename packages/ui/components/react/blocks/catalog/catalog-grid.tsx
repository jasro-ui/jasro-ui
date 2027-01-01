import { formatPrice, ProductCard } from "../product-card";
import type { CatalogProduct } from "./product";

export interface CatalogGridProps {
  products: CatalogProduct[];
  onAdd?: (product: CatalogProduct) => void | Promise<void>;
}

/** Products in rows: two on a phone, three or more on a wide screen. */
export function CatalogGrid({ products, onAdd }: CatalogGridProps) {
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
