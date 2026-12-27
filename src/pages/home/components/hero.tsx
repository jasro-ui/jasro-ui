import { useGSAP } from "@gsap/react";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { useRef } from "react";

import { Command } from "@/pages/home/components/command.tsx";
import { RotatingTitle } from "@/pages/home/components/rotating-title.tsx";
import { m } from "@/paraglide/messages.js";

/** Первый экран: заголовок, текст и кнопки мягко появляются по очереди. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .set("[data-hero]", { visibility: "visible" })
          .from("[data-hero=text]", {
            y: 14,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
          });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24 sm:pb-16"
    >
      <h1
        data-hero="text"
        className="text-4xl leading-[1.1] font-semibold tracking-tighter md:text-5xl lg:text-6xl"
      >
        <RotatingTitle />
      </h1>
      <p data-hero="text" className="mt-6 max-w-xl text-lg text-balance text-muted-foreground">
        {m.home_description()}
      </p>
      <div data-hero="text" className="mt-8 flex flex-wrap justify-center gap-2">
        <Link
          to="/docs/installation"
          className="flex h-9 items-center rounded-[calc(var(--jasro-radius)*1.1)] bg-primary px-3.5 pb-px text-sm font-medium text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {m.home_get_started()}
        </Link>
        <Command>npx jasro-ui init</Command>
      </div>
    </section>
  );
}
