"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Odometer } from "../odometer";
import { Slider } from "../slider";
import { Heading, Text } from "../typography";

const MAX_PEOPLE = 100;

// The bigger the team, the lower the price of one person. An example: put your own steps here.
const steps = [
  { from: 1, price: 8 },
  { from: 10, price: 7 },
  { from: 50, price: 6 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export interface PricingSliderProps extends Omit<ComponentProps<"section">, "children"> {
  /** Where the button leads. */
  startHref?: (people: number) => string;
}

/** The price depends on the number of people: the visitor moves the slider and sees it at once. */
export function PricingSlider({
  startHref = (people) => `/signup?people=${people}`,
  className,
  ...props
}: PricingSliderProps) {
  const [people, setPeople] = useState(12);
  const { price } = steps.filter(({ from }) => people >= from).at(-1)!;

  return (
    <section className={twMerge("grid w-full max-w-md gap-8", className)} {...props}>
      <div className="grid gap-2 text-center">
        <Heading>Pay for your team only</Heading>
        <Text muted>Everything is included, whatever the size.</Text>
      </div>
      <Card className="grid gap-6 p-6">
        <div className="text-center">
          <p className="text-5xl/14 font-semibold tracking-tight tabular-nums">
            <Odometer value={money.format(people * price)} />
          </p>
          <Text size="sm" muted>
            a month, <Odometer value={money.format(price)} /> a person
          </Text>
        </div>
        <Slider
          label="People"
          showValue
          min={1}
          max={MAX_PEOPLE}
          value={people}
          onValueChange={setPeople}
        />
        <ul className="grid gap-1 text-sm text-muted">
          {steps.slice(1).map((step) => (
            <li key={step.from} className="flex justify-between gap-4 tabular-nums">
              <span>From {step.from} people</span>
              <span>{money.format(step.price)} a person</span>
            </li>
          ))}
        </ul>
        <a href={startHref(people)} className={buttonClass({ size: "lg", className: "w-full" })}>
          Start
        </a>
      </Card>
    </section>
  );
}
