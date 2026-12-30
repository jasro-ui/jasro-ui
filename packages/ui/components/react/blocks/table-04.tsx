"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Progress } from "../progress";
import { Switch } from "../switch";
import { Table } from "../table";
import { Heading, Text } from "../typography";

export interface Table04Product {
  name: string;
  image?: string;
  price: number;
  /** How many are left, and how many a full shelf has. */
  left: number;
  full: number;
  isOnSale: boolean;
}

const example: Table04Product[] = [
  { name: "Desk lamp", price: 40, left: 34, full: 50, isOnSale: true },
  { name: "Oak chair", price: 118, left: 4, full: 20, isOnSale: true },
  { name: "Clay vase", price: 32, left: 0, full: 40, isOnSale: false },
  { name: "Morning mug", price: 22, left: 96, full: 120, isOnSale: true },
];

export interface Table04Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  products?: Table04Product[];
  /** Save the new state here. */
  onSaleChange?: (name: string, isOnSale: boolean) => void;
}

/** The stock of a shop: how much is left, and a switch that takes a product off sale. */
export function Table04({
  heading = "Stock",
  products = example,
  onSaleChange,
  className,
  ...props
}: Table04Props) {
  const [onSale, setOnSale] = useState(
    products.filter(({ isOnSale }) => isOnSale).map(({ name }) => name),
  );
  const ending = products.filter(({ left, full }) => left / full < 0.25).length;

  function change(name: string, isOnSale: boolean) {
    setOnSale((all) => (isOnSale ? [...all, name] : all.filter((item) => item !== name)));
    onSaleChange?.(name, isOnSale);
  }

  return (
    <div className={twMerge("@container grid w-full gap-3 text-fg", className)} {...props}>
      <header className="flex items-baseline justify-between gap-3">
        <Heading level={3} size={4}>
          {heading}
        </Heading>
        <Text size="sm" muted>
          {ending} to order again
        </Text>
      </header>
      <Table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Left</th>
            <th className="hidden text-right @lg:table-cell">Price</th>
            <th className="text-right">On sale</th>
          </tr>
        </thead>
        <tbody>
          {products.map(({ name, image, price, left, full }) => (
            <tr key={name}>
              <td>
                <div className="flex items-center gap-3">
                  {image && (
                    <img
                      src={image}
                      alt=""
                      className="hidden size-10 rounded-(--jasro-radius) object-cover @md:block"
                    />
                  )}
                  <span className="font-medium whitespace-nowrap">{name}</span>
                </div>
              </td>
              <td className="@lg:w-56">
                <div className="flex items-center gap-3 tabular-nums">
                  <Progress
                    value={(left / full) * 100}
                    aria-label={`${name}: ${left} of ${full}`}
                    className="hidden @lg:flex"
                  />
                  <span className={twMerge("w-12 shrink-0", left / full < 0.25 && "text-danger")}>
                    {left === 0 ? <Badge variant="danger">None</Badge> : left}
                  </span>
                </div>
              </td>
              <td className="hidden text-right tabular-nums @lg:table-cell">{money.format(price)}</td>
              <td>
                <div className="flex justify-end">
                  <Switch
                    aria-label={`${name} is on sale`}
                    checked={onSale.includes(name)}
                    onChange={(event) => change(name, event.target.checked)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
