"use client";

import { type ComponentProps, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Odometer } from "../odometer";
import { Toggle, ToggleGroup } from "../toggle-group";
import { Heading, Text } from "../typography";

type Period = "month" | "year";

// An example: put your own plans here. Both prices are for one month.
const plans = [
  {
    id: "free",
    title: "Free",
    text: "To try it out.",
    price: { month: 0, year: 0 },
    features: ["1 project", "Up to 3 people", "Help by email"],
  },
  {
    id: "team",
    title: "Team",
    text: "For everyday work.",
    price: { month: 24, year: 19 },
    features: ["Unlimited projects", "Up to 20 people", "Reports", "Answer within a day"],
    popular: true,
  },
  {
    id: "company",
    title: "Company",
    text: "For large teams.",
    price: { month: 79, year: 65 },
    features: ["Everything in Team", "Any number of people", "Sign-in with your system", "Personal manager"],
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export interface PricingProps extends Omit<ComponentProps<"section">, "children"> {
  /** Where the button of a plan leads. */
  planHref?: (plan: string, period: Period) => string;
}

export function Pricing({
  planHref = (plan, period) => `/signup?plan=${plan}&period=${period}`,
  className,
  ...props
}: PricingProps) {
  const [period, setPeriod] = useState<Period>("month");

  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <div className="grid justify-items-center gap-4 text-center">
        <Heading>Simple prices</Heading>
        <Text muted>Start for free, change the plan at any time.</Text>
        <ToggleGroup
          aria-label="Pay"
          value={[period]}
          onValueChange={([next]) => next && setPeriod(next as Period)}
        >
          <Toggle value="month">Monthly</Toggle>
          <Toggle value="year">Yearly</Toggle>
        </ToggleGroup>
      </div>

      <ul className="mt-8 grid gap-4 @3xl:grid-cols-3">
        {plans.map(({ id, title, text, price, features, popular }) => (
          <li key={id} className="grid">
            <Card className={twMerge("flex flex-col gap-6 p-6", popular && "border-primary")}>
              <div className="grid gap-1">
                <div className="flex items-center justify-between gap-2">
                  <Heading level={3}>{title}</Heading>
                  {popular && <Badge>Popular</Badge>}
                </div>
                <Text size="sm" muted>
                  {text}
                </Text>
              </div>
              <div>
                <p className="flex items-baseline gap-1.5">
                  <Odometer
                    value={money.format(price[period])}
                    className="text-4xl/11 font-semibold tracking-tight"
                  />
                  <span className="text-sm text-muted">a month</span>
                </p>
                <Text size="xs" muted>
                  {price[period] === 0
                    ? "No card needed"
                    : period === "year"
                      ? `${money.format(price.year * 12)} once a year`
                      : "Paid every month"}
                </Text>
              </div>
              <ul className="grid gap-2 text-sm">
                {features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-muted"
                    >
                      <path
                        d="m3.5 8.5 3 3 6-7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={planHref(id, period)}
                className={buttonClass({
                  variant: popular ? "primary" : "outline",
                  size: "lg",
                  className: "mt-auto w-full",
                })}
              >
                Choose {title}
              </a>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
