import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";

export interface HeroImageProps extends Omit<ComponentProps<"section">, "children"> {
  /** The address of the picture. It is only a decoration, so screen readers skip it. */
  image: string;
  startHref?: string;
}

/** The picture fills the whole first screen. A shade over it keeps the white text readable. */
export function HeroImage({ image, startHref = "/signup", className, ...props }: HeroImageProps) {
  return (
    <section
      className={twMerge(
        "@container relative isolate flex min-h-dvh w-full items-end overflow-hidden",
        className,
      )}
      {...props}
    >
      <img src={image} alt="" className="absolute inset-0 -z-1 size-full object-cover" />
      <div className="absolute inset-0 -z-1 bg-linear-to-t from-black/85 via-black/50 to-black/10" />
      <div className="mx-auto grid w-full max-w-6xl justify-items-start gap-6 px-4 py-12 @3xl:px-8 @3xl:py-16">
        <Heading level={2} size={1} className="max-w-2xl text-white @3xl:text-6xl/[1.05]">
          Three days without a phone
        </Heading>
        <Text size="lg" className="max-w-lg text-white/85">
          Small groups, quiet trails and dinner by the fire. We take care of the rest.
        </Text>
        <a
          href={startHref}
          className={buttonClass({
            size: "xl",
            className:
              "bg-white text-black not-disabled:hover:bg-white/90 focus-visible:outline-white",
          })}
        >
          Choose a date
        </a>
      </div>
    </section>
  );
}
