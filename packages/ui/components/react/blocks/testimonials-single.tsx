import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { Avatar } from "../avatar";

export interface TestimonialsSingleProps extends Omit<ComponentProps<"section">, "children"> {
  /** Put here only what a real customer said, and ask before you use a name or a photo. */
  text?: string;
  name?: string;
  job?: string;
  /** The address of the photo. */
  photo?: string;
}

/** One strong review in large letters. */
export function TestimonialsSingle({
  text = "One sentence that says it all. Take it from a real customer and do not make it prettier.",
  name = "Customer name",
  job = "Job, company",
  photo,
  className,
  ...props
}: TestimonialsSingleProps) {
  return (
    <section className={twMerge("@container w-full max-w-3xl", className)} {...props}>
      <figure className="grid justify-items-center gap-8 text-center">
        <blockquote className="text-2xl/9 font-medium tracking-tight text-balance @2xl:text-3xl/11">
          “{text}”
        </blockquote>
        <figcaption className="grid justify-items-center gap-3 text-sm">
          <Avatar name={name} src={photo} size="xl" aria-hidden="true" />
          <div>
            <p className="font-medium">{name}</p>
            <p className="text-muted">{job}</p>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
