"use client";

import { Accordion as Base } from "@base-ui/react/accordion";
import { type ComponentProps, createContext, type ReactNode, useContext } from "react";
import { twMerge } from "tailwind-merge";

const trigger = `group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left
  text-sm font-medium text-fg hover:underline focus-visible:rounded-(--jasro-radius-sm)
  focus-visible:outline-2 focus-visible:outline-primary data-disabled:cursor-not-allowed
  data-disabled:no-underline data-disabled:opacity-45`;

const icon = "size-4 shrink-0 text-muted group-data-panel-open:rotate-180";

const iconMotion =
  "transition-transform duration-(--jasro-speed) ease-(--jasro-ease) motion-reduce:transition-none";

const panel = "h-(--accordion-panel-height) overflow-hidden text-sm/6 text-muted";

const panelMotion = `transition-[height] duration-(--jasro-speed) ease-(--jasro-ease)
  data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none`;

const AnimatedContext = createContext(true);

export interface AccordionProps
  extends Omit<ComponentProps<typeof Base.Root<string>>, "className" | "loopFocus" | "orientation"> {
  /** The answers open and close smoothly. */
  animated?: boolean;
  className?: string;
}

/** Only one item is open at a time. Add multiple to open several. */
export function Accordion({ animated = true, className, ...props }: AccordionProps) {
  return (
    <AnimatedContext value={animated}>
      <Base.Root className={twMerge("w-full divide-y divide-line", className)} {...props} />
    </AnimatedContext>
  );
}

export interface AccordionItemProps
  extends Omit<ComponentProps<typeof Base.Item>, "className" | "title" | "value"> {
  /** The line that is always visible. A click on it opens the rest. */
  title: ReactNode;
  /** The name of the item for value and defaultValue. */
  value?: string;
  children: ReactNode;
  className?: string;
}

export function AccordionItem({ title, className, children, ...props }: AccordionItemProps) {
  const animated = useContext(AnimatedContext);

  return (
    <Base.Item className={className} {...props}>
      <Base.Header className="flex">
        <Base.Trigger className={trigger}>
          {title}
          <svg
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={twMerge(icon, animated && iconMotion)}
          >
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Base.Trigger>
      </Base.Header>
      <Base.Panel className={twMerge(panel, animated && panelMotion)}>
        <div className="pb-4">{children}</div>
      </Base.Panel>
    </Base.Item>
  );
}
