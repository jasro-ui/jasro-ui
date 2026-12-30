"use client";

import { type ComponentProps, type ReactNode, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Card } from "../card";
import { Heading, Text } from "../typography";
import {
  type CheckoutOrder,
  type CheckoutProps,
  ContactFields,
  DeliveryFields,
  exampleDeliveries,
  exampleItems,
  examplePayments,
  Options,
  OrderDone,
  OrderSummary,
  read,
} from "./checkout-01";

/** The whole order on one page: for a small shop, or when buyers know what they want. */
export function Checkout02({
  items = exampleItems,
  deliveries = exampleDeliveries,
  payments = examplePayments,
  onOrder,
  shopHref = "/",
  className,
  ...props
}: CheckoutProps) {
  const [order, setOrder] = useState<CheckoutOrder>({ delivery: deliveries[0]?.id ?? "" });
  const [done, setDone] = useState<{ number: string; email?: string }>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    const written = read(event.currentTarget);
    setError("");
    setLoading(true);
    try {
      setDone({ number: (await onOrder?.(written)) ?? "1024", email: written.email });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={twMerge("@container w-full max-w-5xl text-fg", className)} {...props}>
      {done ? (
        <OrderDone {...done} shopHref={shopHref} />
      ) : (
        <form
          ref={form}
          onSubmit={onSubmit}
          className="grid items-start gap-6 @3xl:grid-cols-[1fr_20rem] @3xl:gap-8"
        >
          <div className="grid gap-6">
            <Heading level={1} size={2}>
              Checkout
            </Heading>
            <Part title="Contacts">
              <ContactFields />
            </Part>
            <Part title="Delivery">
              <DeliveryFields order={order} options={deliveries}
                // The address is kept while the buyer looks at other ways.
                onDelivery={(id) => setOrder({ ...order, ...read(form.current), delivery: id })} />
            </Part>
            <Part title="Payment">
              <Options name="payment" options={payments} value={payments[0]?.id} />
            </Part>
          </div>
          <div className="grid gap-3 @3xl:sticky @3xl:top-6">
            <OrderSummary items={items} delivery={deliveries.find(({ id }) => id === order.delivery)} />
            <Text role="alert" size="sm" className="text-danger empty:hidden">
              {error}
            </Text>
            <Button type="submit" size="xl" loading={loading}>
              Place the order
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="grid gap-4">
      <Heading level={2} size={4}>
        {title}
      </Heading>
      {children}
    </Card>
  );
}
