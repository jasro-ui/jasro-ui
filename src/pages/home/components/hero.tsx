import { useGSAP } from "@gsap/react";
import { Badge } from "@jasro/badge.tsx";
import { Heading, Text } from "@jasro/typography.tsx";
import { Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ArrowRightIcon, GlobeIcon, MonitorIcon, SmartphoneIcon } from "lucide-react";
import { useRef } from "react";

import { Command } from "@/pages/home/components/command.tsx";
import { RotatingTitle } from "@/pages/home/components/rotating-title.tsx";
import { m } from "@/paraglide/messages.js";

const platforms = [
  { icon: GlobeIcon, title: m.platform_web, ready: true },
  { icon: MonitorIcon, title: m.platform_desktop, ready: false },
  { icon: SmartphoneIcon, title: m.platform_mobile, ready: false },
];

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
    <section ref={ref} className="relative isolate">
      {/* Точки вокруг текста: под ним и к краям растворяются, на телефоне им нет места */}
      <div aria-hidden="true" className="absolute inset-0 -z-1 max-sm:hidden">
        <div className="absolute inset-0 bg-[radial-gradient(var(--jasro-border)_1px,transparent_1px)] mask-[radial-gradient(ellipse_60%_80%_at_center,transparent_45%,black_70%,transparent)] bg-size-[1.5rem_1.5rem] bg-center" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
        {/* Держится под шапкой, чтобы точки уходили под неё плавно и при прокрутке */}
        <div className="sticky top-16 h-32 bg-linear-to-b from-background to-transparent" />
      </div>
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-12 text-center sm:px-6 sm:pt-20 sm:pb-16">
        <Link
          data-hero="text"
          to="/docs/components/carousel"
          className="group mb-6 flex items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-1 text-xs font-medium text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Badge variant="soft" className="rounded-full">
            {m.play_badge()}
          </Badge>
          {m.home_news()}
          <ArrowRightIcon className="size-3.5 transition-transform duration-(--jasro-speed) group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
        {/* Единственный заголовок крупнее общей шкалы */}
        <Heading
          level={1}
          data-hero="text"
          className="leading-[1.1] tracking-tighter md:text-5xl/[1.1] lg:text-6xl/[1.1]"
        >
          <RotatingTitle />
        </Heading>
        <Text data-hero="text" size="lg" muted className="mt-6 max-w-xl text-balance">
          {m.home_description()}
        </Text>
        <div data-hero="text" className="mt-8 flex flex-wrap justify-center gap-2">
          <Link
            to="/docs/installation"
            className="flex h-9 items-center rounded-(--jasro-radius) bg-primary px-3.5 pb-px text-sm font-medium text-primary-foreground hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {m.home_get_started()}
          </Link>
          <Command>npx jasro-ui init</Command>
        </div>
        <ul
          data-hero="text"
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted"
        >
          {platforms.map(({ icon: Icon, title, ready }) => (
            <li key={title()} className="flex items-center gap-2">
              <Icon className={`size-4 ${ready ? "text-fg" : ""}`} />
              <span className={ready ? "text-fg" : undefined}>{title()}</span>
              {!ready && <span className="text-xs">{m.home_soon()}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
