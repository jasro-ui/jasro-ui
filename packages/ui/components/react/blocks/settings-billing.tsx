import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { buttonClass } from "../button";
import { Card } from "../card";
import { Progress } from "../progress";
import { Table } from "../table";
import { Heading, Text } from "../typography";

export interface Invoice {
  id: string;
  date: string;
  total: string;
  paid: boolean;
  /** The address of the file. */
  href: string;
}

export interface SettingsBillingProps extends Omit<ComponentProps<"div">, "children"> {
  plan: { title: string; price: string; nextPayment: string };
  usage: { title: string; used: number; limit: number }[];
  /** For example "Visa, ends with 4242". Never keep the whole number of a card. */
  card: string;
  invoices: Invoice[];
  planHref?: string;
  cardHref?: string;
}

/** The plan, how much of it is used, the card and the invoices. */
export function SettingsBilling({
  plan,
  usage,
  card,
  invoices,
  planHref = "/pricing",
  cardHref = "#card",
  className,
  ...props
}: SettingsBillingProps) {
  return (
    <div className={twMerge("grid w-full max-w-2xl gap-6", className)} {...props}>
      <Card className="grid gap-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="grid gap-1">
            <Heading size={3}>{plan.title}</Heading>
            <Text size="sm" muted>
              {plan.price}. Next payment: {plan.nextPayment}.
            </Text>
          </div>
          <a href={planHref} className={buttonClass({ variant: "outline" })}>
            Change the plan
          </a>
        </div>
        <div className="grid gap-4">
          {usage.map(({ title, used, limit }) => (
            <div key={title} className="grid gap-2">
              <div className="flex justify-between gap-4 text-sm">
                <span className="font-medium">{title}</span>
                <span className="text-muted tabular-nums">
                  {used} of {limit}
                </span>
              </div>
              <Progress aria-label={title} value={Math.min(100, (used / limit) * 100)} />
            </div>
          ))}
        </div>
      </Card>

      <Card className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="grid gap-1">
          <Heading size={3}>Card</Heading>
          <Text size="sm" muted>
            {card}
          </Text>
        </div>
        <a href={cardHref} className={buttonClass({ variant: "outline" })}>
          Change
        </a>
      </Card>

      <section className="grid min-w-0 gap-3">
        <Heading size={3}>Invoices</Heading>
        <Table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
              <th className="text-right">Total</th>
              <th>
                <span className="sr-only">File</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(({ id, date, total, paid, href }) => (
              <tr key={id}>
                <td className="whitespace-nowrap">{date}</td>
                <td>
                  <Badge variant={paid ? "soft" : "danger"}>{paid ? "Paid" : "Not paid"}</Badge>
                </td>
                <td className="text-right tabular-nums">{total}</td>
                <td className="text-right">
                  <a
                    href={href}
                    aria-label={`Download the invoice, ${date}`}
                    className="rounded-(--jasro-radius-sm) font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    PDF
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </section>
    </div>
  );
}
