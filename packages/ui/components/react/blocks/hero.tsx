import type { ComponentProps, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";

export interface HeroProps extends Omit<ComponentProps<"section">, "children"> {
  startHref?: string;
  moreHref?: string;
  /** A picture or a screenshot of your product. It stands in a frame under the text. */
  children?: ReactNode;
}

/** The first screen of a landing page. */
export function Hero({
  startHref = "/signup",
  moreHref = "#features",
  className,
  children,
  ...props
}: HeroProps) {
  return (
    <section
      className={twMerge("@container w-full px-4 pt-16 text-center", !children && "pb-16", className)}
      {...props}
    >
      <div className="mx-auto grid max-w-2xl justify-items-center gap-6">
        <Badge variant="outline" className="rounded-full px-2.5">
          Now for teams
        </Badge>
        <Heading level={2} size={1} className="@2xl:text-5xl/[1.1]">
          Orders, customers and reports in one place
        </Heading>
        <Text size="lg" muted className="text-balance">
          Less time on spreadsheets, more on your customers. Set up in five minutes.
        </Text>
        <div className="flex flex-wrap justify-center gap-2">
          <a href={startHref} className={buttonClass({ size: "xl" })}>
            Start for free
          </a>
          <a href={moreHref} className={buttonClass({ variant: "outline", size: "xl" })}>
            How it works
          </a>
        </div>
      </div>
      {children && (
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-t-(--jasro-radius-xl) border border-b-0 border-line text-left shadow-xl shadow-black/10">
          {children}
        </div>
      )}
    </section>
  );
}
