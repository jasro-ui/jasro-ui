import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";

export interface HeroSplitProps extends Omit<ComponentProps<"section">, "children"> {
  image: string;
  /** What is in the picture. Leave it empty when the picture is only a decoration. */
  imageAlt?: string;
  startHref?: string;
  moreHref?: string;
}

/** The text on the left and a picture on the right. When there is little room, one under another. */
export function HeroSplit({
  image,
  imageAlt = "",
  startHref = "/signup",
  moreHref = "#features",
  className,
  ...props
}: HeroSplitProps) {
  return (
    <section className={twMerge("@container w-full px-4 py-12", className)} {...props}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 @3xl:grid-cols-2">
        <div className="grid justify-items-start gap-6">
          <Heading level={2} size={1} className="@4xl:text-5xl/[1.1]">
            Your shop, open day and night
          </Heading>
          <Text size="lg" muted>
            Take orders while you sleep. We keep the list, the payments and the deliveries in order.
          </Text>
          <div className="flex flex-wrap gap-2">
            <a href={startHref} className={buttonClass({ size: "xl" })}>
              Start for free
            </a>
            <a href={moreHref} className={buttonClass({ variant: "ghost", size: "xl" })}>
              How it works
            </a>
          </div>
        </div>
        <img
          src={image}
          alt={imageAlt}
          className="aspect-4/3 w-full rounded-(--jasro-radius-xl) object-cover"
        />
      </div>
    </section>
  );
}
