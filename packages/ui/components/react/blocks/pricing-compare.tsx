import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Table } from "../table";
import { Heading, Text } from "../typography";

// An example: put your own plans here.
const plans = [
  { id: "free", title: "Free", price: "$0" },
  { id: "team", title: "Team", price: "$24", popular: true },
  { id: "company", title: "Company", price: "$79" },
];

// true is a mark, false is a dash, and text is shown as it is.
const features: { title: string; values: (string | boolean)[] }[] = [
  { title: "Projects", values: ["1", "No limit", "No limit"] },
  { title: "People", values: ["3", "20", "No limit"] },
  { title: "Storage", values: ["1 GB", "100 GB", "1 TB"] },
  { title: "Reports", values: [false, true, true] },
  { title: "Sign-in with your system", values: [false, false, true] },
  { title: "Personal manager", values: [false, false, true] },
];

export interface PricingCompareProps extends Omit<ComponentProps<"section">, "children"> {
  /** Where the button of a plan leads. */
  planHref?: (plan: string) => string;
}

/** The plans side by side in a table. On a phone it scrolls, and the first column stays. */
export function PricingCompare({
  planHref = (plan) => `/signup?plan=${plan}`,
  className,
  ...props
}: PricingCompareProps) {
  const sticky = "sticky left-0 bg-bg";

  return (
    <section className={twMerge("grid w-full max-w-5xl gap-8", className)} {...props}>
      <div className="grid gap-2 text-center">
        <Heading>Compare the plans</Heading>
        <Text muted>Prices are for one month.</Text>
      </div>
      <Table>
        <thead>
          <tr>
            <td className={twMerge("min-w-32", sticky)} />
            {plans.map(({ id, title, price, popular }) => (
              <th key={id} className="min-w-36 p-4 align-top">
                <div className="grid gap-3">
                  <div>
                    <p>{title}</p>
                    <p className="text-2xl/8 tabular-nums">{price}</p>
                  </div>
                  <a
                    href={planHref(id)}
                    aria-label={`Choose ${title}`}
                    className={buttonClass({ variant: popular ? "primary" : "outline" })}
                  >
                    Choose
                  </a>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map(({ title, values }) => (
            <tr key={title}>
              <th className={sticky}>{title}</th>
              {values.map((value, index) => (
                <td key={plans[index]!.id} className="px-4">
                  {typeof value === "string" ? value : <Mark on={value} />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </section>
  );
}

function Mark({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      role="img"
      aria-label={on ? "Yes" : "No"}
      className={twMerge("size-4", !on && "text-muted")}
    >
      <path
        d={on ? "m3.5 8.5 3 3 6-7" : "M5 8h6"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
