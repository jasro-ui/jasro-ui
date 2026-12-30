"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button, buttonClass } from "../button";
import { Card } from "../card";
import { Empty } from "../empty";
import { Input, type InputProps } from "../input";
import { Label } from "../label";
import { RadioCard, RadioCards } from "../radio";
import { Stepper } from "../stepper";
import { Heading, Text } from "../typography";
import { type CartItem, sumOf } from "./cart";
import { formatPrice } from "./product-card";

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

/** All the fields of a form by their names. */
export const read = (form: HTMLFormElement | null): CheckoutOrder =>
  form ? (Object.fromEntries(new FormData(form)) as CheckoutOrder) : {};

function Field({ label, ...props }: InputProps & { label: string }) {
  return (
    <Label className="grid content-start gap-2">
      {label}
      <Input {...props} />
    </Label>
  );
}

export function ContactFields({ order = {} }: { order?: CheckoutOrder }) {
  return (
    <div className="grid gap-4 @md:grid-cols-2">
      <Field label="Name" name="name" autoComplete="name" defaultValue={order.name} required />
      <Field
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        defaultValue={order.phone}
        required
      />
      <div className="@md:col-span-2">
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={order.email}
          required
        />
      </div>
    </div>
  );
}

export interface DeliveryFieldsProps {
  order: CheckoutOrder;
  options: CheckoutOption[];
  onDelivery: (id: string) => void;
}

/** A way of delivery and the address. An option with the id "pickup" needs no address. */
export function DeliveryFields({ order, options, onDelivery }: DeliveryFieldsProps) {
  return (
    <>
      <Options name="delivery" options={options} value={order.delivery} onChange={onDelivery} />
      {order.delivery !== "pickup" && (
        <div className="grid gap-4 @md:grid-cols-2">
          <Field
            label="City"
            name="city"
            autoComplete="address-level2"
            defaultValue={order.city}
            required
          />
          <Field
            label="Street and house"
            name="address"
            autoComplete="street-address"
            defaultValue={order.address}
            required
          />
        </div>
      )}
    </>
  );
}

export interface OptionsProps {
  name: string;
  options: CheckoutOption[];
  value?: string;
  onChange?: (id: string) => void;
}

export function Options({ name, options, value, onChange }: OptionsProps) {
  return (
    <RadioCards name={name} aria-label={name} className="grid gap-3">
      {options.map(({ id, title, text, price }) => (
        <RadioCard
          key={id}
          value={id}
          defaultChecked={id === value}
          onChange={() => onChange?.(id)}
          required
        >
          <span className="font-medium">{title}</span>
          {price !== undefined && <span className="tabular-nums"> · {formatPrice(price)}</span>}
          <span className="block text-muted">{text}</span>
        </RadioCard>
      ))}
    </RadioCards>
  );
}

export interface OrderSummaryProps {
  items: CartItem[];
  /** Before it is chosen, there is only the sum of the products. */
  delivery?: CheckoutOption;
}

/** What is bought and how much it costs. */
export function OrderSummary({ items, delivery }: OrderSummaryProps) {
  const sum = sumOf(items);

  return (
    <Card className="grid gap-4 text-sm">
      <Heading level={2} size={4}>
        Your order
      </Heading>
      <ul className="grid gap-3">
        {items.map(({ id, title, text, price, count, image }) => (
          <li key={id} className="flex items-center gap-3">
            {image && (
              <img src={image} alt="" className="size-12 rounded-(--jasro-radius) object-cover" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{title}</p>
              <p className="text-muted">
                {text && `${text}, `}× {count}
              </p>
            </div>
            <span className="tabular-nums">{formatPrice(price * count)}</span>
          </li>
        ))}
      </ul>
      <dl aria-live="polite" className="grid gap-2 border-t border-line pt-4 tabular-nums">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Products</dt>
          <dd>{formatPrice(sum)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Delivery</dt>
          <dd>
            {delivery ? (delivery.price ? formatPrice(delivery.price) : "Free") : "On the next step"}
          </dd>
        </div>
        <div className="flex justify-between gap-4 pt-1 text-base font-semibold">
          <dt>Total</dt>
          <dd>{formatPrice(sum + (delivery?.price ?? 0))}</dd>
        </div>
      </dl>
    </Card>
  );
}

export interface OrderDoneProps {
  number: string;
  email?: string;
  shopHref: string;
}

export function OrderDone({ number, email, shopHref }: OrderDoneProps) {
  return (
    <Empty
      role="status"
      level={2}
      icon={
        <svg viewBox="0 0 16 16" fill="none">
          <path
            d="m3 8.5 3.5 3.5L13 4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      title={`Order ${number} is placed`}
      text={email && `We have sent the details to ${email}.`}
      className="py-16"
    >
      <a href={shopHref} className={buttonClass({ variant: "outline" })}>
        Back to the shop
      </a>
    </Empty>
  );
}
