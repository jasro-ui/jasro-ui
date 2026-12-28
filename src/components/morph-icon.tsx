import gsap from "gsap";
import { type ComponentProps, useEffect, useRef } from "react";

/** Линии иконок Lucide. */
const icons = {
  check: ["M4 12l5 5L20 6"],
  copy: [
    "M8 10a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z",
    "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
  ],
  link: [
    "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
    "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
  ],
};

const POINTS = 40;

/** Точки через равные промежутки вдоль линии. */
function pointsOf(d: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const step = path.getTotalLength() / (POINTS - 1);
  return Array.from({ length: POINTS }, (_, index) => path.getPointAtLength(index * step));
}

/** Иконка, которая перетекает в галочку, пока `done` включён, и обратно. */
export function MorphIcon({
  icon,
  done,
  ...props
}: { icon: "copy" | "link"; done: boolean } & ComponentProps<"svg">) {
  const ref = useRef<SVGSVGElement>(null);
  /** 0 — исходная иконка, 1 — галочка. */
  const progress = useRef({ value: 0 });
  const from = icons[icon];
  const to = icons.check[0]!;

  useEffect(() => {
    const target = done ? 1 : 0;
    const state = progress.current;
    if (state.value === target) return;

    const end = pointsOf(to);
    const lines = [...ref.current!.querySelectorAll("path")].map((path, index) => ({
      path,
      original: from[index]!,
      start: pointsOf(from[index]!),
    }));

    function draw() {
      for (const { path, original, start } of lines) {
        const points = start.map(({ x, y }, index) => {
          const { x: endX, y: endY } = end[index]!;
          return `${x + (endX - x) * state.value} ${y + (endY - y) * state.value}`;
        });
        // В покое стоят точные линии Lucide, а не точки
        const still = state.value === 0 ? original : state.value === 1 ? to : undefined;
        path.setAttribute("d", still ?? `M${points.join("L")}`);
      }
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tween = gsap.to(state, {
      value: target,
      duration: reduced ? 0 : 0.35,
      ease: "power2.inOut",
      onUpdate: draw,
      onComplete: draw,
    });
    return () => {
      tween.kill();
    };
  }, [done, from, to]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {from.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
