import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Heading } from "../typography";

// An example: put the real numbers of one customer here.
const results = [
  { value: "00%", title: "what became better" },
  { value: "0 h", title: "what takes less time" },
  { value: "00", title: "what there is more of" },
];

export interface TestimonialsStoryProps extends Omit<ComponentProps<"section">, "children"> {
  /** A photo of the customer or of their work. */
  image: string;
  /** What is in the photo. */
  imageAlt?: string;
  storyHref?: string;
}

/** The story of one customer: a photo, a few words and what has changed in numbers. */
export function TestimonialsStory({
  image,
  imageAlt = "",
  storyHref = "#story",
  className,
  ...props
}: TestimonialsStoryProps) {
  return (
    <section className={twMerge("@container w-full max-w-5xl", className)} {...props}>
      <div className="grid items-center gap-8 @3xl:grid-cols-2 @3xl:gap-12">
        <img
          src={image}
          alt={imageAlt}
          className="aspect-4/3 w-full rounded-(--jasro-radius-xl) object-cover"
        />
        <div className="grid justify-items-start gap-6">
          <Heading>How a customer solved a problem with you</Heading>
          <figure className="grid gap-3">
            <blockquote>What it was like before, what they did and what they have now.</blockquote>
            <figcaption className="text-sm text-muted">Customer name, job, company</figcaption>
          </figure>
          <dl className="grid w-full grid-cols-3 gap-4 border-y border-line py-4">
            {results.map(({ value, title }) => (
              <div key={title} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-xs text-muted">{title}</dt>
                <dd className="text-2xl/8 font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <a href={storyHref} className={buttonClass({ variant: "outline" })}>
            Read the story
          </a>
        </div>
      </div>
    </section>
  );
}
