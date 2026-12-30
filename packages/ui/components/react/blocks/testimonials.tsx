import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Card } from "../card";
import { Rating } from "../rating";
import { Heading, Text } from "../typography";

// Put here only what real customers said, and ask them before you use a name or a photo.
const reviews = [
  {
    text: "What the customer liked most, in their own words.",
    rating: 5,
    name: "Customer 1",
    job: "Job, company",
  },
  {
    text: "What was hard before, and what changed with your product. Two or three sentences are enough: a short review is read to the end.",
    rating: 5,
    name: "Customer 2",
    job: "Job, company",
  },
  {
    text: "A number helps: how many hours a week it saves now.",
    rating: 4,
    name: "Customer 3",
    job: "Job, company",
  },
];

/** Three reviews in a row. */
export function Testimonials({ className, ...props }: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <div className="grid gap-2 text-center">
        <Heading>What customers say</Heading>
        <Text muted>In their own words.</Text>
      </div>
      <ul className="mt-8 grid gap-4 @3xl:grid-cols-3">
        {reviews.map(({ text, rating, name, job }) => (
          <li key={name} className="grid">
            <Card className="p-6">
              <figure className="flex h-full flex-col justify-between gap-6">
                <div className="grid gap-3">
<Rating readOnly size="sm" value={rating} />
<blockquote className="text-sm/6">{text}</blockquote>
</div>
                <figcaption className="flex items-center gap-3 text-sm">
                  <Avatar name={name} aria-hidden="true" />
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-muted">{job}</p>
                  </div>
                </figcaption>
              </figure>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
