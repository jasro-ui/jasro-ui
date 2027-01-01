import type { CartItem } from "../cart";

export interface CheckoutOption {
  id: string;
  title: string;
  text: string;
  /** What it adds to the sum. */
  price?: number;
}

/** The names of the fields and what is written there. */
export type CheckoutOrder = Record<string, string>;

export const exampleItems: CartItem[] = [
  { id: "1", title: "Clay mug", text: "350 ml", price: 24, count: 2, image: "", href: "#" },
  { id: "2", title: "Table lamp", text: "Warm light", price: 68, count: 1, image: "", href: "#" },
];

export const exampleDeliveries: CheckoutOption[] = [
  { id: "courier", title: "Courier", text: "Tomorrow, to the door", price: 6 },
  { id: "post", title: "Post", text: "Three or four days", price: 3 },
  { id: "pickup", title: "Pick up yourself", text: "Today, from the shop" },
];

// Never ask for the number of a card yourself: send the buyer to the page of Stripe, Payme or a bank.
export const examplePayments: CheckoutOption[] = [
  { id: "card", title: "By card", text: "On the safe page of the bank" },
  { id: "cash", title: "When you get it", text: "By card or in cash" },
];

/** All the fields of a form by their names. */
export const read = (form: HTMLFormElement | null): CheckoutOrder =>
  form ? (Object.fromEntries(new FormData(form)) as CheckoutOrder) : {};
