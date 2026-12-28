import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Heading, Text } from "../typography";

// An example: put what your buyer gets here.
const features = [
  "All lessons and tests",
  "Works on a phone and a computer",
  "Updates for a year",
  "Answers by email",
];

export interface PricingSingleProps extends Omit<ComponentProps<"section">, "children"> {
  price?: string;
  buyHref?: string;
}

/** One product with one price: nothing to choose. */
export function PricingSingle({
  price = "$49",
  buyHref = "/checkout",
  className,
  ...props
}: PricingSingleProps) {
  return (
    <section className={twMerge("@container w-full max-w-3xl", className)} {...props}>
      <Card className="grid overflow-hidden p-0 @xl:grid-cols-[1fr_16rem]">
        <div className="grid content-start gap-6 p-6 @xl:p-8">
          <div className="grid gap-2">
            <Heading>The whole course</Heading>
            <Text muted>Pay once and learn at your own pace.</Text>
          </div>
          <ul className="grid gap-2 text-sm">
            {features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <Check />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-center gap-4 border-t border-line bg-faint p-6 text-center @xl:border-t-0 @xl:border-l">
          <div>
            <p className="text-5xl/14 font-semibold tracking-tight tabular-nums">{price}</p>
            <Text size="sm" muted>
              One payment
            </Text>
          </div>
          <a href={buyHref} className={buttonClass({ size: "lg", className: "w-full" })}>
            Buy
          </a>
        </div>
      </Card>
    </section>
  );
}

function Check() {
  return (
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
  );
}
