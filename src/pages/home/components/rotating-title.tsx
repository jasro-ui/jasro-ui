import { useEffect, useRef, useState } from "react";

import { m } from "@/paraglide/messages.js";

/** Скорость в миллисекундах: пауза на готовой фразе, пауза между фразами, набор и стирание буквы. */
const HOLD = 2200;
const GAP = 250;
const TYPE = 60;
const ERASE = 28;

/**
 * Заголовок: начало стоит на месте, окончание печатается, стирается и сменяется следующим.
 * Фраза всегда занимает полную ширину, ненабранные буквы просто невидимы. Поэтому она стоит
 * по центру и не сдвигается, пока печатается. Под курсором готовая фраза остаётся на экране.
 */
export function RotatingTitle() {
  const endings: string[] = [
    m.home_title_end_1(),
    m.home_title_end_2(),
    m.home_title_end_3(),
    m.home_title_end_4(),
  ];
  const [{ index, length }, setPosition] = useState({ index: 0, length: endings[0]!.length });
  const hovered = useRef(false);
  const phrases = useRef(endings);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const list = phrases.current;
    let current = 0;
    let shown = list[0]!.length;
    let erasing = false;
    let timer = setTimeout(tick, HOLD);

    function tick() {
      let delay = erasing ? ERASE : TYPE;
      if (!erasing && shown === list[current]!.length) {
        if (hovered.current) {
          timer = setTimeout(tick, 200);
          return;
        }
        erasing = true;
      }
      if (erasing && shown > 0) {
        shown--;
        if (shown === 0) delay = GAP;
      } else {
        if (erasing) {
          erasing = false;
          current = (current + 1) % list.length;
        }
        shown++;
        if (shown === list[current]!.length) delay = HOLD;
      }
      setPosition({ index: current, length: shown });
      timer = setTimeout(tick, delay);
    }

    return () => clearTimeout(timer);
  }, []);

  const phrase = endings[index]!;

  return (
    <>
      <span className="sr-only">{`${m.home_title_start()} ${endings[0]}`}</span>
      <span
        aria-hidden="true"
        className="block"
        onMouseEnter={() => (hovered.current = true)}
        onMouseLeave={() => (hovered.current = false)}
      >
        <span className="block text-muted">{m.home_title_start()}</span>
        <span className="grid">
          {/* Невидимые копии держат высоту самой длинной фразы, чтобы страница не прыгала */}
          {endings.map((ending) => (
            <span key={ending} className="invisible col-start-1 row-start-1">
              {ending}
            </span>
          ))}
          <span data-typed className="col-start-1 row-start-1">
            {phrase.slice(0, length)}
            <span className="relative">
              <span
                className={`absolute top-[0.14em] left-[0.06em] h-[0.95em] w-[0.05em] rounded-full bg-current motion-reduce:hidden ${length === phrase.length ? "animate-pulse" : ""}`}
              />
            </span>
            <span className="invisible">{phrase.slice(length)}</span>
          </span>
        </span>
      </span>
    </>
  );
}
