"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "../button";
import { Stepper } from "../stepper";
import { Heading, Text } from "../typography";
import type { CartItem } from "./cart";
import { ContactFields } from "./checkout-01/contact-fields";
import { DeliveryFields } from "./checkout-01/delivery-fields";
import { Options } from "./checkout-01/options";
import { OrderDone } from "./checkout-01/order-done";
import { OrderSummary } from "./checkout-01/order-summary";
import {
  type CheckoutOption,
  type CheckoutOrder,
  exampleDeliveries,
  exampleItems,
  examplePayments,
  read,
} from "./checkout-01/order";

export { ContactFields } from "./checkout-01/contact-fields";
export { DeliveryFields, type DeliveryFieldsProps } from "./checkout-01/delivery-fields";
export { Options, type OptionsProps } from "./checkout-01/options";
export { OrderDone, type OrderDoneProps } from "./checkout-01/order-done";
export { OrderSummary, type OrderSummaryProps } from "./checkout-01/order-summary";
export {
  type CheckoutOption,
  type CheckoutOrder,
  exampleDeliveries,
  exampleItems,
  examplePayments,
  read,
} from "./checkout-01/order";

export interface CheckoutProps extends Omit<ComponentProps<"section">, "children"> {
  items?: CartItem[];
  deliveries?: CheckoutOption[];
  payments?: CheckoutOption[];
  /** Create the order and return its number. An error thrown inside shows above the button. */
  onOrder?: (order: CheckoutOrder) => Promise<string>;
  shopHref?: string;
}

const steps = [{ title: "Contacts" }, { title: "Delivery" }, { title: "Payment" }];

/** The way to an order in three steps, with the products and the sum next to it. */
export function Checkout01({
  items = exampleItems,
  deliveries = exampleDeliveries,
  payments = examplePayments,
  onOrder,
  shopHref = "/",
  className,
  ...props
}: CheckoutProps) {
  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<CheckoutOrder>({
    delivery: deliveries[0]?.id ?? "",
    payment: payments[0]?.id ?? "",
  });
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step);

  // A new step starts from its title, also for a screen reader. Not when the page opens.
  useEffect(() => {
    if (shown.current !== step) title.current?.focus();
    shown.current = step;
  }, [step]);

  /** Keeps what is written on this step and opens another one. */
  function go(next: number) {
    const written = { ...order, ...read(form.current) };
    setOrder(written);
    setError("");
    setStep(next);
    return written;
  }

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    if (step < steps.length - 1) {
      go(step + 1);
      return;
    }
    setError("");
    setLoading(true);
    try {
      const written = { ...order, ...read(form.current) };
      setNumber((await onOrder?.(written)) ?? "1024");
      go(steps.length);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const delivery = deliveries.find(({ id }) => id === order.delivery);

  return (
    <section className={twMerge("@container w-full max-w-5xl text-fg", className)} {...props}>
      <Stepper steps={steps} value={step} onValueChange={number ? undefined : go} />
      {number ? (
        <OrderDone number={number} email={order.email} shopHref={shopHref} />
      ) : (
        <div className="mt-8 grid items-start gap-8 @3xl:grid-cols-[1fr_20rem]">
          <form ref={form} key={step} onSubmit={onSubmit} className="grid gap-5">
            <Heading ref={title} level={2} size={3} tabIndex={-1} className="outline-hidden">
              {steps[step]?.title}
            </Heading>
            {step === 0 && <ContactFields order={order} />}
            {step === 1 && (
              <DeliveryFields
                order={order}
                options={deliveries}
                onDelivery={(id) => setOrder({ ...order, ...read(form.current), delivery: id })}
              />
            )}
            {step === 2 && <Options name="payment" options={payments} value={order.payment} />}
            <Text role="alert" size="sm" className="text-danger empty:hidden">
              {error}
            </Text>
            <div className="flex justify-between gap-3">
              {step > 0 && (
                <Button variant="outline" size="lg" disabled={loading} onClick={() => go(step - 1)}>
                  Back
                </Button>
              )}
              <Button type="submit" size="lg" loading={loading} className="ml-auto">
                {step < steps.length - 1 ? "Continue" : "Place the order"}
              </Button>
            </div>
          </form>
          <OrderSummary items={items} delivery={step > 0 ? delivery : undefined} />
        </div>
      )}
    </section>
  );
}
