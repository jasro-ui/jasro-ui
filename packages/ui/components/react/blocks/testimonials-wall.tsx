import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Card } from "../card";
import { Rating } from "../rating";
import { Heading } from "../typography";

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
  {
    text: "Why they chose you and not somebody else.",
    rating: 5,
    name: "Customer 4",
    job: "Job, company",
  },
  {
    text: "What they would tell a friend who is still thinking. Leave it the way they said it, with their own words and mistakes.",
    rating: 4,
    name: "Customer 5",
    job: "Job, company",
  },
  {
    text: "The small thing they did not expect and now cannot work without.",
    rating: 5,
    name: "Customer 6",
    job: "Job, company",
  },
];

/** Many reviews of different length: the cards fill the columns without holes. */
export function TestimonialsWall({
  className,
  ...props
}: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <Heading className="text-center">What customers say</Heading>
      <ul className="mt-8 gap-4 @xl:columns-2 @4xl:columns-3">
        {reviews.map(({ text, rating, name, job }) => (
          <li key={name} className="mb-4 break-inside-avoid last:mb-0">
            <Card className="p-5">
              <figure className="grid gap-4">
                <figcaption className="flex items-center gap-3 text-sm">
                  <Avatar name={name} aria-hidden="true" />
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-muted">{job}</p>
                  </div>
                </figcaption>
                <div className="grid gap-2">
<Rating readOnly size="sm" value={rating} />
<blockquote className="text-sm/6">{text}</blockquote>
</div>
              </figure>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
