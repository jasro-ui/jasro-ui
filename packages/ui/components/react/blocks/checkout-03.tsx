import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Stepper, type StepperStep } from "../stepper";
import { Heading, Text } from "../typography";
import type { CartItem } from "./cart";
import { type CheckoutOption, exampleDeliveries, exampleItems, OrderSummary } from "./checkout-01";

// An example: put your own order here.
const exampleSteps: StepperStep[] = [
  { title: "The order is paid", text: "Today, 10:24" },
  { title: "Packing", text: "Usually takes an hour" },
  { title: "On the way", text: "The courier will call you" },
  { title: "Delivered" },
];

export interface Checkout03Props extends Omit<ComponentProps<"section">, "children"> {
  number?: string;
  /** What happens to the order, and the number of the current step from 0. */
  steps?: StepperStep[];
  step?: number;
  address?: string;
  items?: CartItem[];
  delivery?: CheckoutOption;
  helpHref?: string;
}

/** The page of an order: where it is now, the address and what is inside. */
export function Checkout03({
  number = "1024",
  steps = exampleSteps,
  step = 1,
  address = "Tashkent, 12 Green Street",
  items = exampleItems,
  delivery = exampleDeliveries[0],
  helpHref = "/help",
  className,
  ...props
}: Checkout03Props) {
  return (
    <section className={twMerge("@container w-full max-w-4xl text-fg", className)} {...props}>
      <header className="flex flex-wrap items-center gap-3">
        <Heading level={2}>Order {number}</Heading>
        <Badge variant="soft">{steps[step]?.title ?? "Done"}</Badge>
      </header>
      <div className="mt-6 grid items-start gap-6 @3xl:grid-cols-[1fr_20rem]">
        <Card className="grid gap-6">
          <Stepper vertical steps={steps} value={step} />
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <div>
              <Text size="sm" muted>
                {delivery?.title}
              </Text>
              <Text size="sm" className="font-medium">
                {address}
              </Text>
            </div>
            <a href={helpHref} className={buttonClass({ variant: "outline", size: "sm" })}>
              Need help?
            </a>
          </div>
        </Card>
        <OrderSummary items={items} delivery={delivery} />
      </div>
    </section>
  );
}
