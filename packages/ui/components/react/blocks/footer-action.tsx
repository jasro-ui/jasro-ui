import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";
import { buttonClass } from "../button";
import { Heading, Text } from "../typography";
import { FooterLine } from "./footer-line";

export interface FooterActionProps extends Omit<ComponentProps<"footer">, "children"> {
  startHref?: string;
}

/** The last call before the end of the page, and a line with links under it. */
export function FooterAction({ startHref = "/signup", className, ...props }: FooterActionProps) {
  return (
    <div className={twMerge("@container w-full bg-bg text-fg", className)}>
      <section className="grid justify-items-center gap-6 border-t border-line bg-faint px-4 py-16 text-center">
        <div className="grid gap-2">
          <Heading size={1}>Try it today</Heading>
          <Text size="lg" muted>
            It is free, and you do not need a card.
          </Text>
        </div>
        <a href={startHref} className={buttonClass({ size: "xl" })}>
          Start for free
        </a>
      </section>
      <FooterLine {...props} />
    </div>
  );
}
