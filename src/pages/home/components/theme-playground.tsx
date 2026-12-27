import { Button } from "@jasro/button.tsx";
import { Input } from "@jasro/input.tsx";
import { type CSSProperties, useEffect, useState } from "react";

import { m } from "@/paraglide/messages.js";

/** Значения совпадают с `data-accent` в index.css. */
const accents = [
  { id: "blue", title: m.theme_blue, light: "#3b4fe0", dark: "#8b9cff" },
  { id: "green", title: m.theme_green, light: "#14724a", dark: "#6fd3a0" },
  { id: "berry", title: m.theme_berry, light: "#b3245f", dark: "#ff8fb8" },
  { id: "amber", title: m.theme_amber, light: "#9a5200", dark: "#f0b35a" },
];

const DEFAULT_RADIUS = 8;

/** Примерка темы: меняет цвет и скругление всего сайта, пока открыта главная. */
export function ThemePlayground() {
  const [accent, setAccent] = useState(accents[0]!);
  const [radius, setRadius] = useState(DEFAULT_RADIUS);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent = accent.id;
    root.style.setProperty("--jasro-radius", `${radius}px`);
    return () => {
      delete root.dataset.accent;
      root.style.removeProperty("--jasro-radius");
    };
  }, [accent, radius]);

  return (
    <div className="grid overflow-hidden rounded-2xl bg-background text-foreground sm:grid-cols-2">
      <form className="flex flex-col p-6" onSubmit={(event) => event.preventDefault()}>
        <h2 className="text-lg font-semibold">{m.theme_sample_title()}</h2>
        <label htmlFor="invite-email" className="mt-5 mb-2 text-sm font-medium">
          {m.theme_sample_email()}
        </label>
        <Input id="invite-email" type="email" placeholder="ali@example.com" />
        <div className="mt-5 flex flex-wrap gap-2">
          <Button type="submit">{m.theme_sample_send()}</Button>
          <Button variant="outline">{m.theme_sample_cancel()}</Button>
        </div>
      </form>

      <div className="flex flex-col gap-5 border-t bg-surface p-6 sm:border-t-0 sm:border-l">
        <h2 className="text-lg font-semibold">{m.theme_title()}</h2>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">{m.theme_color()}</legend>
          <div className="flex gap-3">
            {accents.map((item) => (
              <label key={item.id} className="relative size-9 cursor-pointer">
                <input
                  type="radio"
                  name="accent"
                  aria-label={item.title()}
                  checked={item.id === accent.id}
                  onChange={() => setAccent(item)}
                  className="peer absolute inset-0 cursor-pointer opacity-0"
                />
                <span
                  style={{ "--light": item.light, "--dark": item.dark } as CSSProperties}
                  className="block size-full rounded-lg bg-(--light) ring-offset-2 ring-offset-muted peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-4 dark:bg-(--dark)"
                />
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-2 text-sm font-medium">
          <span className="flex justify-between">
            {m.theme_radius()} <output className="tabular-nums">{radius}px</output>
          </span>
          <input
            type="range"
            min={0}
            max={20}
            value={radius}
            onChange={(event) => setRadius(event.target.valueAsNumber)}
            className="h-6 w-full cursor-pointer accent-primary"
          />
        </label>
      </div>

      <div className="border-t p-6 text-sm sm:col-span-2">
        <p className="text-muted-foreground">{m.theme_hint()}</p>
        <pre className="mt-3 overflow-x-auto font-mono leading-6">
          <span className="block dark:hidden">--jasro-primary: {accent.light};</span>
          <span className="hidden dark:block">--jasro-primary: {accent.dark};</span>
          <span className="block">--jasro-radius: {radius}px;</span>
        </pre>
      </div>
    </div>
  );
}
