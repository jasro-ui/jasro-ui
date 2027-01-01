export interface CatalogProduct {
  title: string;
  price: number;
  image: string;
  href: string;
  /** The section of the shop: "Kitchen". */
  kind: string;
}
