"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { Input } from "../input";
import { Label } from "../label";
import { Odometer } from "../odometer";
import { Progress } from "../progress";
import { Heading, Text } from "../typography";
import { CartList, type CartProps, sumOf } from "./cart";
import { formatPrice } from "./product-card";

export interface CartPromoProps extends CartProps {
  /** From this sum the delivery is free. */
  freeFrom: number;
  /** Check the code on your server and return the discount as a part: 0.1 is 10%. Throw an Error to show its text. */
  onPromo: (code: string) => Promise<number>;
}

/** With a promo code and a line that shows how much is left to a free delivery. */
export function CartPromo({
  items,
  freeFrom,
  onPromo,
  onCountChange,
  onRemove,
  checkoutHref = "/checkout",
  className,
  ...props
}: CartPromoProps) {
  const id = useId();
  const [discount, setDiscount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const sum = sumOf(items);
  const left = Math.max(0, freeFrom - sum);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code")).trim();
    setError("");
    setLoading(true);
    try {
      setDiscount(await onPromo(code));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={twMerge("grid w-full max-w-xl gap-6", className)} {...props}>
      <Heading level={2}>Cart</Heading>
      <Progress
        value={Math.min(100, (sum / freeFrom) * 100)}
        label={left > 0 ? `${formatPrice(left)} more for a free delivery` : "The delivery is free"}
      />
      <CartList items={items} onCountChange={onCountChange} onRemove={onRemove} />
      <Card className="grid gap-5">
        <form onSubmit={onSubmit} className="grid gap-2">
          <Label htmlFor={id}>Promo code</Label>
          <div className="flex gap-2">
            <Input
              id={id}
              name="code"
              autoComplete="off"
              autoCapitalize="characters"
              aria-invalid={error ? true : undefined}
              aria-describedby={`${id}-error`}
              required
            />
            <Button type="submit" variant="soft" loading={loading}>
              Apply
            </Button>
          </div>
          <Text id={`${id}-error`} role="alert" size="sm" className="text-danger empty:hidden">
            {error}
          </Text>
        </form>
        <dl className="grid gap-2 text-sm" aria-live="polite">
          <Row title="Products" value={formatPrice(sum)} />
          {discount > 0 && <Row title="Promo code" value={`−${formatPrice(sum * discount)}`} />}
          <Row title="Delivery" value={left > 0 ? "After the address" : "Free"} />
          <div className="flex justify-between gap-4 border-t border-line pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums"><Odometer value={formatPrice(sum * (1 - discount))} /></dd>
          </div>
        </dl>
        {items.length > 0 && (
          <a href={checkoutHref} className={buttonClass({ size: "xl" })}>
            Check out
          </a>
        )}
      </Card>
      <Text size="sm" muted>
        You can return a thing within 14 days.
      </Text>
    </section>
  );
}

function Row({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{title}</dt>
      <dd>
        <Odometer value={value} />
      </dd>
    </div>
  );
}
