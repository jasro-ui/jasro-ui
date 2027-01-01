export interface CartItem {
  id: string;
  title: string;
  /** The color, the size and so on. */
  text?: string;
  /** For one thing. */
  price: number;
  count: number;
  image: string;
  href: string;
}

export const sumOf = (items: CartItem[]) =>
  items.reduce((sum, { price, count }) => sum + price * count, 0);
