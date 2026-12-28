"use client";

import {
  type ComponentProps,
  type KeyboardEvent,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { twMerge } from "tailwind-merge";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

// The button looks like Select.
const trigger = `flex h-8 w-full cursor-pointer items-center justify-between gap-2
  rounded-(--jasro-radius) border border-strong bg-faint pr-2 pb-px pl-2.5 text-left text-sm
  font-normal text-fg transition duration-(--jasro-speed-fast)
  enabled:hover:not-focus-visible:not-aria-invalid:border-field focus-visible:border-primary
  focus-visible:ring-3 focus-visible:ring-primary/18 focus-visible:outline-hidden
  aria-invalid:border-danger aria-invalid:bg-danger/6 aria-invalid:focus-visible:ring-danger/18
  data-popup-open:border-primary disabled:cursor-not-allowed disabled:opacity-50
  pointer-coarse:h-10 pointer-coarse:text-base`;

const arrow = `grid size-8 cursor-pointer place-items-center rounded-(--jasro-radius-sm) text-muted
  transition-colors duration-(--jasro-speed-fast) hover:bg-soft hover:text-fg
  focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary
  disabled:pointer-events-none disabled:opacity-45`;

const picker = `h-8 cursor-pointer appearance-none rounded-(--jasro-radius-sm) bg-transparent px-1.5
  text-sm font-semibold text-fg capitalize transition-colors duration-(--jasro-speed-fast)
  hover:bg-soft focus-visible:outline-2 focus-visible:-outline-offset-2
  focus-visible:outline-primary [&>option]:bg-bg [&>option]:text-fg`;

const dayButton = `grid size-8 cursor-pointer place-items-center rounded-(--jasro-radius-sm) text-sm
  tabular-nums transition-colors duration-(--jasro-speed-fast) hover:bg-soft
  focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary
  data-outside:text-muted data-today:font-semibold data-today:underline
  data-today:underline-offset-4 aria-pressed:bg-primary aria-pressed:text-primary-fg
  aria-disabled:cursor-not-allowed aria-disabled:opacity-35 aria-disabled:hover:bg-transparent
  pointer-coarse:size-10`;

interface DateOptions {
  /** The first day that can be chosen. */
  min?: Date;
  /** The last day that can be chosen. */
  max?: Date;
  /** Return true for a day that cannot be chosen, for example a weekend. */
  isDisabled?: (date: Date) => boolean;
  /** The language of the months and the days: "en-US", "ru". */
  locale?: string;
  /** The first day of the week: 0 is Sunday, 1 is Monday. */
  weekStart?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** The texts for screen readers. */
  labels?: Partial<typeof defaultLabels>;
}

const defaultLabels = {
  previous: "Previous month",
  next: "Next month",
  month: "Month",
  year: "Year",
};

export interface DatePickerProps
  extends DateOptions, Omit<ComponentProps<"button">, "children" | "defaultValue" | "value"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  /** The text while no date is chosen. */
  placeholder?: string;
  /** How to write the date on the button. */
  format?: Intl.DateTimeFormatOptions;
  /** The calendar opens softly. */
  animated?: boolean;
}

/** A button with a calendar. In a form the date is sent as 2026-12-31. */
export function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "Choose a date",
  format = { dateStyle: "medium" },
  animated = true,
  min,
  max,
  isDisabled,
  locale = "en-US",
  weekStart,
  labels,
  name,
  form,
  className,
  ...props
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue);
  const popup = useRef<HTMLDivElement>(null);
  const textId = useId();
  const date = value === undefined ? inner : value;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={twMerge(trigger, className)} aria-describedby={textId} {...props}>
        <span id={textId} className={twMerge("truncate", !date && "text-muted")}>
          {date ? new Intl.DateTimeFormat(locale, format).format(date) : placeholder}
        </span>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 text-muted">
          <path
            d="M2.5 6.5h11M5.5 1.75v2.5M10.5 1.75v2.5M4 3h8a1.5 1.5 0 0 1 1.5 1.5V12a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 12V4.5A1.5 1.5 0 0 1 4 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </PopoverTrigger>
      {name && <input type="hidden" name={name} form={form} value={date ? keyOf(date) : ""} />}
      <PopoverContent
        ref={popup}
        align="start"
        animated={animated}
        aria-label={placeholder}
        initialFocus={() =>
          popup.current?.querySelector<HTMLElement>("[data-day][tabindex='0']") ?? true
        }
        className="w-auto p-2"
      >
        <Calendar
          value={date}
          onValueChange={(next) => {
            setInner(next);
            onValueChange?.(next);
            setOpen(false);
          }}
          min={min}
          max={max}
          isDisabled={isDisabled}
          locale={locale}
          weekStart={weekStart}
          labels={labels}
        />
      </PopoverContent>
    </Popover>
  );
}

export interface CalendarProps
  extends DateOptions, Omit<ComponentProps<"div">, "children" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
}

/** The calendar itself, for when it should always be visible. */
export function Calendar({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  isDisabled,
  locale = "en-US",
  weekStart = 1,
  labels,
  className,
  ...props
}: CalendarProps) {
  const [inner, setInner] = useState(defaultValue);
  const [moved, setMoved] = useState<Date | null>(null);
  const grid = useRef<HTMLTableElement>(null);
  const shouldFocus = useRef(false);
  const today = useToday();
  const text = { ...defaultLabels, ...labels };

  const selected = value === undefined ? inner : value;
  // The day the arrow keys start from. Its month is the one on the screen.
  const current = moved ?? selected ?? clamp(today ? fromKey(today) : new Date(2000, 0, 1), min, max);
  const year = current.getFullYear();
  const month = current.getMonth();
  const minMonth = min && monthIndex(min);
  const maxMonth = max && monthIndex(max);
  const shown = monthIndex(current);

  useLayoutEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus();
  }, [moved]);

  const isOff = (day: Date) =>
    (min !== undefined && keyOf(day) < keyOf(min)) ||
    (max !== undefined && keyOf(day) > keyOf(max)) ||
    Boolean(isDisabled?.(day));

  const move = (day: Date) => setMoved(clamp(day, min, max));

  function choose(day: Date) {
    if (isOff(day)) return;
    setMoved(day);
    setInner(day);
    onValueChange?.(day);
  }

  function onKeyDown(event: KeyboardEvent) {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const weekday = (current.getDay() - weekStart + 7) % 7;
    const target = {
      ArrowLeft: () => addDays(current, -rtl),
      ArrowRight: () => addDays(current, rtl),
      ArrowUp: () => addDays(current, -7),
      ArrowDown: () => addDays(current, 7),
      Home: () => addDays(current, -weekday),
      End: () => addDays(current, 6 - weekday),
      PageUp: () => addMonths(current, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(current, event.shiftKey ? 12 : 1),
    }[event.key];
    if (!target) return;
    event.preventDefault();
    shouldFocus.current = true;
    move(target());
  }

  const monthName = new Intl.DateTimeFormat(locale, { month: "long" });
  const shortDay = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const longDay = new Intl.DateTimeFormat(locale, { weekday: "long" });
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "full" });

  const firstYear = min?.getFullYear() ?? Math.min(year, 2000) - 100;
  const lastYear = max?.getFullYear() ?? Math.max(year, 2000) + 100;
  const start = addDays(new Date(year, month, 1), -((new Date(year, month, 1).getDay() - weekStart + 7) % 7));
  // Always six weeks, so the calendar does not change its height.
  const weeks = range(0, 5).map((week) => range(0, 6).map((day) => addDays(start, week * 7 + day)));

  return (
    <div
      className={twMerge("w-fit text-fg", !today && !selected && "invisible", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-1 pb-1">
        <button
          type="button"
          aria-label={text.previous}
          disabled={minMonth !== undefined && shown <= minMonth}
          onClick={() => move(addMonths(current, -1))}
          className={arrow}
        >
          <Chevron className="rotate-180 rtl:rotate-0" />
        </button>
        <div className="flex">
          <select
            aria-label={text.month}
            value={month}
            onChange={(event) => move(addMonths(current, Number(event.target.value) - month))}
            className={picker}
          >
            {range(0, 11).map((index) => (
              <option
                key={index}
                value={index}
                disabled={
                  (minMonth !== undefined && year * 12 + index < minMonth) ||
                  (maxMonth !== undefined && year * 12 + index > maxMonth)
                }
              >
                {monthName.format(new Date(2000, index, 1))}
              </option>
            ))}
          </select>
          <select
            aria-label={text.year}
            value={year}
            onChange={(event) => move(addMonths(current, (Number(event.target.value) - year) * 12))}
            className={picker}
          >
            {range(firstYear, lastYear).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <button
          type="button"
          aria-label={text.next}
          disabled={maxMonth !== undefined && shown >= maxMonth}
          onClick={() => move(addMonths(current, 1))}
          className={arrow}
        >
          <Chevron className="rtl:rotate-180" />
        </button>
      </div>
      <table
        ref={grid}
        role="grid"
        aria-label={`${monthName.format(current)} ${year}`}
        onKeyDown={onKeyDown}
        className="border-separate border-spacing-0.5 pointer-coarse:border-spacing-0"
      >
        <thead>
          <tr>
            {weeks[0]!.map((day) => (
              <th
                key={day.getDay()}
                scope="col"
                aria-label={longDay.format(day)}
                className="h-7 text-xs font-medium text-muted"
              >
                {shortDay.format(day)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={keyOf(week[0]!)}>
              {week.map((day) => {
                const key = keyOf(day);
                return (
                  <td key={key} className="p-0">
                    <button
                      type="button"
                      data-day={key}
                      data-outside={day.getMonth() !== month || undefined}
                      data-today={key === today || undefined}
                      tabIndex={key === keyOf(current) ? 0 : -1}
                      aria-label={fullDate.format(day)}
                      aria-current={key === today ? "date" : undefined}
                      aria-pressed={selected ? key === keyOf(selected) : false}
                      aria-disabled={isOff(day) || undefined}
                      onClick={() => choose(day)}
                      className={dayButton}
                    >
                      {day.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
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

const never = () => () => {};

/** Today as a key. The server may live in another day, so it does not know: there it is null. */
const useToday = () =>
  useSyncExternalStore<string | null>(
    never,
    () => keyOf(new Date()),
    () => null,
  );

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

/** The day in the time zone of the user: 2026-12-31. Keys can be compared as text. */
function keyOf(date: Date) {
  const pad = (number: number, length: number) => String(number).padStart(length, "0");
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`;
}

function fromKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year!, month! - 1, day);
}

const monthIndex = (date: Date) => date.getFullYear() * 12 + date.getMonth();

const addDays = (date: Date, days: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

// January 31 plus a month is the last day of February, not the beginning of March.
function addMonths(date: Date, months: number) {
  const last = new Date(date.getFullYear(), date.getMonth() + months + 1, 0);
  last.setDate(Math.min(date.getDate(), last.getDate()));
  return last;
}

function clamp(date: Date, min?: Date, max?: Date) {
  if (min && keyOf(date) < keyOf(min)) return min;
  if (max && keyOf(date) > keyOf(max)) return max;
  return date;
}
