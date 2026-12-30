"use client";

import { type ComponentProps, useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Heading, Text } from "../typography";

export interface Stats06Item {
  value: number;
  /** What stands before and after the number: "$", "%", "+". */
  before?: string;
  after?: string;
  title: string;
  text: string;
}

const example: Stats06Item[] = [
  { value: 12400, after: "+", title: "Shops", text: "sell with Acme every day" },
  { value: 98, after: "%", title: "Happy owners", text: "stay with us after a year" },
  { value: 36, before: "$", after: "M", title: "In sales", text: "went through Acme in 2026" },
  { value: 24, after: "/7", title: "Support", text: "answers in five minutes" },
];

export interface Stats06Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  text?: string;
  items?: Stats06Item[];
}

/** Big numbers for the main page of a site. They count up when a visitor scrolls to them. */
export function Stats06({
  heading = "Numbers speak for us",
  text = "Small shops and big brands grow with Acme.",
  items = example,
  className,
  ...props
}: Stats06Props) {
  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <div className="grid gap-2 text-center">
        <Heading size={1}>{heading}</Heading>
        <Text size="lg" muted>
          {text}
        </Text>
      </div>
      <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 @3xl:grid-cols-4 @3xl:gap-0 @3xl:divide-x @3xl:divide-line">
        {items.map(({ value, before, after, title, text }) => (
          <div key={title} className="grid content-start gap-1 text-center @3xl:px-6">
            <dd className="text-4xl/11 font-semibold tracking-tight tabular-nums @3xl:text-5xl/13">
              {before}
              <CountUp value={value} />
              {after}
            </dd>
            <dt className="font-medium">{title}</dt>
            <dd className="text-sm text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Counts from 0 to the number once, when it comes into view. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();

      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / 1200);
        // Fast at first, slow at the end.
        setShown(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{shown.toLocaleString("en-US")}</span>;
}
