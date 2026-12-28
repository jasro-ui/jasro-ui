"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";
import { Card } from "../card";
import { Carousel } from "../carousel";
import { Heading } from "../typography";

// Put here only what real customers said, and ask them before you use a name or a photo.
const reviews = [
  {
    text: "What the customer liked most, in their own words.",
    name: "Customer 1",
    job: "Job, company",
  },
  {
    text: "What was hard before, and what changed with your product. Two or three sentences are enough: a short review is read to the end.",
    name: "Customer 2",
    job: "Job, company",
  },
  {
    text: "A number helps: how many hours a week it saves now.",
    name: "Customer 3",
    job: "Job, company",
  },
  {
    text: "Why they chose you and not somebody else.",
    name: "Customer 4",
    job: "Job, company",
  },
  {
    text: "What they would tell a friend who is still thinking. Leave it the way they said it, with their own words and mistakes.",
    name: "Customer 5",
    job: "Job, company",
  },
  {
    text: "The small thing they did not expect and now cannot work without.",
    name: "Customer 6",
    job: "Job, company",
  },
];

/** Reviews in a row that scrolls: three at once when there is room, one on a phone. */
export function TestimonialsCarousel({
  className,
  ...props
}: Omit<ComponentProps<"section">, "children">) {
  return (
    <section className={twMerge("@container grid w-full max-w-5xl gap-6", className)} {...props}>
      <Heading>What customers say</Heading>
      <Carousel aria-label="Reviews" slideClassName="@xl:basis-1/2 @4xl:basis-1/3">
        {reviews.map(({ text, name, job }) => (
          <Card key={name} className="h-full p-6">
            <figure className="flex h-full flex-col justify-between gap-6">
              <blockquote className="text-sm/6">{text}</blockquote>
              <figcaption className="flex items-center gap-3 text-sm">
                <Avatar name={name} aria-hidden="true" />
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-muted">{job}</p>
                </div>
              </figcaption>
            </figure>
          </Card>
        ))}
      </Carousel>
    </section>
  );
}
