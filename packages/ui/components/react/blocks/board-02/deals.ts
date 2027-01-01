export interface Board02Deal {
  id: number;
  company: string;
  person: string;
  sum: number;
  /** What to do next. */
  next?: string;
  /** The next step is late. */
  isLate?: boolean;
  stage: string;
}

export interface Board02Stage {
  name: string;
  /** How often deals from here end well, in percent. */
  chance: number;
}

export const exampleStages: Board02Stage[] = [
  { name: "New", chance: 10 },
  { name: "Talks", chance: 40 },
  { name: "Offer", chance: 70 },
  { name: "Won", chance: 100 },
];

export const example: Board02Deal[] = [
  { id: 1, company: "Green Post", person: "Aziza Karimova", sum: 4200, next: "Call today", stage: "New" },
  { id: 2, company: "Clay Works", person: "Timur Aliev", sum: 1800, next: "Write a letter", isLate: true, stage: "New" },
  { id: 3, company: "North Coffee", person: "Olga Petrova", sum: 7600, next: "Meet on Monday", stage: "Talks" },
  { id: 4, company: "Oak & Sons", person: "Daniel Kim", sum: 12400, next: "Send the contract", stage: "Offer" },
  { id: 5, company: "Blue Lake", person: "Aziza Karimova", sum: 3100, next: "Wait for an answer", stage: "Offer" },
  { id: 6, company: "Sun Bakery", person: "Timur Aliev", sum: 5900, stage: "Won" },
];

export const sumOf = (deals: Board02Deal[]) => deals.reduce((total, { sum }) => total + sum, 0);

export const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
