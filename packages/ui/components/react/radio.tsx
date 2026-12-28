"use client";

import {
  type ComponentProps,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { twMerge } from "tailwind-merge";

// A native radio button: arrow keys move between the ones that share a name. The dot is ::before.
const base = `grid size-4.5 shrink-0 cursor-pointer appearance-none place-content-center rounded-full
  border border-field bg-faint transition duration-(--jasro-speed-fast) before:size-2 before:scale-50
  before:rounded-full before:bg-primary-fg before:opacity-0 before:transition before:duration-(--jasro-speed-fast)
  before:content-[''] enabled:hover:border-primary checked:border-primary checked:bg-primary
  checked:before:scale-100 checked:before:opacity-100 focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-primary aria-invalid:border-danger
  disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:size-5.5
  pointer-coarse:before:size-2.5 forced-colors:appearance-auto forced-colors:before:hidden`;

export type RadioProps = Omit<ComponentProps<"input">, "type">;

export function Radio({ className, ...props }: RadioProps) {
  return <input type="radio" className={twMerge(base, className)} {...props} />;
}

const card = `group/card relative flex cursor-pointer items-start justify-between gap-3
  rounded-(--jasro-radius) border border-line p-4 text-sm transition-colors duration-(--jasro-speed-fast)
  hover:not-has-disabled:border-field has-disabled:cursor-not-allowed has-disabled:text-muted`;

// The frame lies right on the border of the card, whatever its thickness.
const onBorder = "absolute -inset-(--line) [--line:var(--jasro-line-width,1px)]";

const frame = `pointer-events-none ${onBorder} rounded-[inherit] border-2 border-primary
  opacity-0 transition-opacity duration-(--jasro-speed) group-has-checked/card:opacity-100
  group-data-[animation=none]/cards:transition-none
  group-data-[animation=trace]/cards:transition-none motion-reduce:transition-none`;

// The running line is cut at the edges of its card, so nothing is visible between the cards.
const line = `pointer-events-none ${onBorder} size-[calc(100%+var(--line)*2)] overflow-hidden
  rounded-[inherit] fill-none stroke-primary stroke-2 opacity-0`;

type Animation = "fade" | "trace";

const CardsContext = createContext<{ name?: string; animation?: Animation | "none" }>({});

export interface RadioCardsProps extends ComponentProps<"div"> {
  /** The shared name of the group: only one card with it can be selected. */
  name: string;
  /**
   * How the frame gets to the selected card: "fade" shows it softly, "trace" sends a line along
   * the edges of the cards.
   */
  animation?: Animation;
  /** With false the frame moves to the selected card at once. */
  animated?: boolean;
}

/** A group of cards: one of them can be selected. */
export function RadioCards({
  name,
  animation: kind = "fade",
  animated = true,
  className,
  children,
  ...props
}: RadioCardsProps) {
  const animation: Animation | "none" = animated ? kind : "none";
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<Element | null>(null);
  const context = useMemo(() => ({ name, animation }), [name, animation]);

  const update = useCallback(() => {
    const selected = ref.current?.querySelector("input:checked")?.closest("label") ?? null;
    if (animation === "trace" && last.current && selected && last.current !== selected) {
      redraw(last.current, selected, ref.current?.querySelectorAll("label") ?? []);
    }
    last.current = selected;
  }, [animation]);

  // Runs after every render, because a new checked prop does not send any event.
  useLayoutEffect(update);

  useEffect(() => {
    const group = ref.current;
    // The browser resets the fields right after this event.
    const reset = () => setTimeout(update);

    group?.addEventListener("change", update);
    document.addEventListener("reset", reset);
    return () => {
      group?.removeEventListener("change", update);
      document.removeEventListener("reset", reset);
    };
  }, [update]);

  return (
    <CardsContext value={context}>
      <div
        ref={ref}
        role="radiogroup"
        data-animation={animation}
        className={twMerge("group/cards grid gap-3", className)}
        {...props}
      >
        {children}
      </div>
    </CardsContext>
  );
}

export type RadioCardProps = RadioProps;

/** One card. The children are its text, className styles the whole card. */
export function RadioCard({ className, children, ...props }: RadioCardProps) {
  const { name, animation } = useContext(CardsContext);

  return (
    <label className={twMerge(card, className)}>
      <span className="min-w-0">{children}</span>
      <Radio name={name} {...props} />
      <span data-frame aria-hidden="true" className={frame} />
      {animation === "trace" && (
        <svg data-line aria-hidden="true" className={line}>
          <path pathLength={1} />
          <path pathLength={1} />
        </svg>
      )}
    </label>
  );
}

/**
 * The frame of the old card runs away to the side of the new one. The line goes through the cards
 * between them and draws the frame of the new card.
 */
function redraw(from: Element, to: Element, cards: Iterable<Element>) {
  // After a quick second click the line starts again from the last selected card.
  for (const card of cards) {
    for (const animation of card.getAnimations({ subtree: true })) {
      if (!(animation instanceof CSSTransition)) animation.cancel();
    }
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const a = center(from);
  const b = center(to);
  const row = Math.abs(b.x - a.x) > Math.abs(b.y - a.y);
  const back = row ? b.x < a.x : b.y < a.y;

  const between = [...cards]
    .map((card) => ({ card, ...center(card) }))
    .filter(({ card, x, y, width, height }) => {
      if (card === from || card === to) return false;
      return row
        ? (x - a.x) * (x - b.x) < 0 && Math.max(Math.abs(y - a.y), Math.abs(y - b.y)) < height / 2
        : (y - a.y) * (y - b.y) < 0 && Math.max(Math.abs(x - a.x), Math.abs(x - b.x)) < width / 2;
    })
    .sort((c, d) => Math.hypot(c.x - a.x, c.y - a.y) - Math.hypot(d.x - a.x, d.y - a.y));

  // A long way takes a bit more time, but never too much.
  const step = Math.min(170, 400 / Math.max(between.length, 1));
  const arrival = 180 + between.length * step;

  run(from, "out", row, back, { duration: 240, easing: "cubic-bezier(0.5, 0, 0.75, 0)" });
  between.forEach(({ card }, index) => {
    run(card, "through", row, back, { duration: 240, delay: 180 + index * step });
  });
  run(to, "in", row, back, {
    duration: 460,
    delay: arrival,
    easing: "cubic-bezier(0.2, 0.7, 0.3, 1)",
  });
}

function center(element: Element) {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2, width, height };
}

/** Runs the line along both halves of one card. */
function run(
  card: Element,
  way: "out" | "through" | "in",
  row: boolean,
  back: boolean,
  timing: KeyframeAnimationOptions,
) {
  const frame = card.querySelector("[data-frame]");
  const svg = card.querySelector("[data-line]");
  if (!frame || !svg) return;

  const options: KeyframeAnimationOptions = { fill: "backwards", ...timing };
  svg.animate({ opacity: [1, 1] }, options);
  // The line draws the new frame, and the frame itself comes when the line is ready.
  if (way === "in") frame.animate({ opacity: [0, 0] }, options);

  // The offset moves a dash along the path. A dash and its gap are 3 lengths of the path together.
  const [dash, offset] = {
    out: ["1 2", ["3", "2"]],
    through: ["0.4 2.6", ["3.4", "2"]],
    in: ["1 2", ["4", "3"]],
  }[way] as [string, string[]];

  svg.querySelectorAll("path").forEach((path, half) => {
    path.setAttribute("d", halfOutline(card, row, back, half === 0));
    path.style.strokeDasharray = dash;
    path.animate({ strokeDashoffset: offset }, options);
  });
}

/** Half of the outline of a card: from the middle of the side where the line comes in. */
function halfOutline(card: Element, row: boolean, back: boolean, first: boolean) {
  const { width, height } = card.getBoundingClientRect();
  const length = (row ? width : height) - 1;
  const across = (row ? height : width) - 1;
  const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0;
  const r = Math.max(0, Math.min(radius - 1, (length - 1) / 2, (across - 1) / 2));

  // u goes along the way of the line and v goes across it.
  const point = (u: number, v: number) => {
    const along = back ? length + 1 - u : u;
    const side = first ? v : across + 1 - v;
    return row ? `${along} ${side}` : `${side} ${along}`;
  };
  const corner = `A ${r} ${r} 0 0 ${(first !== back) === row ? 1 : 0}`;
  const middle = (across + 1) / 2;

  return [
    `M ${point(1, middle)} L ${point(1, 1 + r)} ${corner} ${point(1 + r, 1)}`,
    `L ${point(length - r, 1)} ${corner} ${point(length, 1 + r)} L ${point(length, middle)}`,
  ].join(" ");
}
