"use client";

import {
  Children,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { twMerge } from "tailwind-merge";

const arrow = `grid size-8 cursor-pointer place-items-center rounded-(--jasro-radius) border
  border-line text-fg transition-colors duration-(--jasro-speed-fast) hover:bg-soft
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
  disabled:pointer-events-none disabled:opacity-45 pointer-coarse:size-10`;

// The dot is small, but the button around it is easy to hit.
const dot = `group grid h-6 w-4 cursor-pointer place-items-center rounded-(--jasro-radius-sm)
  focus-visible:outline-2 focus-visible:outline-primary`;

const defaultLabels = {
  previous: "Previous slide",
  next: "Next slide",
  slide: (number: number) => `Go to slide ${number}`,
};

export interface CarouselProps extends ComponentProps<"section"> {
  /** Every child is a slide. */
  children: ReactNode;
  /** Classes of each slide. Its width is set here: basis-1/2 shows two at once. */
  slideClassName?: string;
  /** The texts for screen readers. Name the carousel itself with aria-label. */
  labels?: Partial<typeof defaultLabels>;
  /** The buttons scroll smoothly. */
  animated?: boolean;
}

/** Slides in a row. Scrolling is native, so a finger and a touchpad work as everywhere. */
export function Carousel({
  children,
  slideClassName,
  labels,
  animated = true,
  className,
  ...props
}: CarouselProps) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLUListElement>(null);
  /** Where the buttons are scrolling to: a second click counts from there. */
  const target = useRef<number | null>(null);
  // The places where the scrolling stops. With several slides at once there are fewer of them.
  const [stops, setStops] = useState<number[]>(() => slides.map((_, index) => index));
  const [current, setCurrent] = useState(0);
  const text = { ...defaultLabels, ...labels };

  useEffect(() => {
    const list = track.current!;

    function measure() {
      const found = stopsOf(list);
      const position = Math.abs(list.scrollLeft);
      const index = nearest(found, position);
      if (index === target.current) target.current = null;
      setStops((old) => (old.join() === found.join() ? old : found));
      setCurrent(index);
    }
    // The person has taken over, so the buttons count from what is on the screen.
    const release = () => {
      target.current = null;
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    list.addEventListener("scroll", measure, { passive: true });
    list.addEventListener("pointerdown", release);
    list.addEventListener("wheel", release, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
      list.removeEventListener("pointerdown", release);
      list.removeEventListener("wheel", release);
    };
  }, [slides.length]);

  function go(index: number) {
    const list = track.current;
    if (!list) return;
    const places = stopsOf(list);
    const next = Math.min(Math.max(index, 0), places.length - 1);
    const still = !animated || matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.current = next;
    list.scrollTo({
      left: places[next]! * (isRtl(list) ? -1 : 1),
      behavior: still ? "instant" : "smooth",
    });
  }

  const step = (by: number) => go((target.current ?? current) + by);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    // Arrows inside a slide belong to its own fields.
    if (event.target !== event.currentTarget) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    step((event.key === "ArrowRight") === isRtl(event.currentTarget) ? -1 : 1);
  }

  return (
    <section
      aria-roledescription="carousel"
      className={twMerge("grid w-full min-w-0 gap-3 text-fg", className)}
      {...props}
    >
      <div className="overflow-hidden">
        <ul
          ref={track}
          tabIndex={0}
          aria-label={props["aria-label"]}
          onKeyDown={onKeyDown}
          className="-ms-4 flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain outline-hidden focus-visible:[&>li>*]:outline-2 focus-visible:[&>li>*]:-outline-offset-2 focus-visible:[&>li>*]:outline-primary [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <li
              key={index}
              className={twMerge("min-w-0 shrink-0 basis-full snap-start ps-4", slideClassName)}
            >
              {slide}
            </li>
          ))}
        </ul>
      </div>
      <div className={twMerge("flex items-center gap-2", stops.length < 2 && "hidden")}>
        <div className="mr-auto flex flex-wrap rtl:mr-0 rtl:ml-auto">
          {stops.map((stop, index) => (
            <button
              key={stop}
              type="button"
              aria-label={text.slide(index + 1)}
              aria-current={index === current || undefined}
              onClick={() => go(index)}
              className={dot}
            >
              <span className="size-2 rounded-full bg-strong transition-colors duration-(--jasro-speed-fast) group-hover:bg-field group-aria-current:bg-primary" />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={text.previous}
          disabled={current === 0}
          onClick={() => step(-1)}
          className={arrow}
        >
          <Chevron className="rotate-180 rtl:rotate-0" />
        </button>
        <button
          type="button"
          aria-label={text.next}
          disabled={current >= stops.length - 1}
          onClick={() => step(1)}
          className={arrow}
        >
          <Chevron className="rtl:rotate-180" />
        </button>
      </div>
    </section>
  );
}

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={twMerge("size-4", className)}>
      <path
        d="m6 4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const isRtl = (element: Element) => getComputedStyle(element).direction === "rtl";

/** How far each slide is from the start, but never further than the list can scroll. */
function stopsOf(list: HTMLElement) {
  const rtl = isRtl(list);
  const frame = list.getBoundingClientRect();
  const position = Math.abs(list.scrollLeft);
  const max = list.scrollWidth - list.clientWidth;
  const places = [...list.children].map((slide) => {
    const { left, right } = slide.getBoundingClientRect();
    return Math.round(Math.min(position + (rtl ? frame.right - right : left - frame.left), max));
  });
  return [...new Set(places)];
}

function nearest(places: number[], position: number) {
  let best = 0;
  places.forEach((place, index) => {
    if (Math.abs(place - position) < Math.abs(places[best]! - position)) best = index;
  });
  return best;
}
