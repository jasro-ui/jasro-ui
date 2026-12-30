"use client";

import { type ComponentProps, type ReactNode, useState } from "react";
import {
  Area,
  Bar,
  BarChart as BarRoot,
  type BarShapeProps,
  CartesianGrid,
  ComposedChart,
  Line,
  Pie,
  PieChart as PieRoot,
  Rectangle,
  ResponsiveContainer,
  Sector,
  Tooltip,
  type TooltipContentProps,
  XAxis,
  YAxis,
} from "recharts";
import { twMerge } from "tailwind-merge";

/**
 * The colors of the series: shades of the main color of the theme. More than five the eye cannot
 * tell apart, so pass your own color then. Take them for your own list next to a chart.
 */
export const chartColors = [100, 58, 38, 25, 16].map(
  (percent) => `color-mix(in oklab, var(--color-primary) ${percent}%, var(--color-bg))`,
);

const shadeOf = (index: number) => chartColors[Math.min(index, chartColors.length - 1)]!;

const tick = { fill: "var(--color-muted)", fontSize: 12 };
const full = new Intl.NumberFormat("en-US");
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });

export interface ChartSeries<Item> {
  /** The field of data with the numbers. */
  key: keyof Item & string;
  /** The name for the legend and the hint. */
  label: string;
  /** Any CSS color. Without it the series take shades of the main color in turn. */
  color?: string;
  /** A dotted line, for example for a forecast or a plan. For LineChart. */
  dashed?: boolean;
}

interface CommonProps extends Omit<ComponentProps<"div">, "children"> {
  /** How to write a number, for example with a currency. */
  format?: (value: number) => string;
  /** The names of the colors under the chart. By default they appear with the second series. */
  legend?: boolean;
  /** The chart draws itself when it appears and moves to new numbers smoothly. */
  animated?: boolean;
}

export interface ChartProps<Item> extends CommonProps {
  data: Item[];
  /** The field of data with the names on the axis: a month, a day, a product. */
  x: keyof Item & string;
  series: ChartSeries<Item>[];
  /** The lines behind the chart. */
  grid?: boolean;
  /** The numbers on the side. */
  axis?: boolean;
  /** The top of the axis, for example 100 for percents. By default it follows the data. */
  max?: number;
}

/** Lines: how something changes. Good for comparing a few series. */
export function LineChart<Item extends object>(props: ChartProps<Item>) {
  return (
    <Plot
      {...props}
      draw={(series, color) => (
        <Line
          key={series.key}
          type="monotone"
          dataKey={series.key as string}
          name={series.label}
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={series.dashed ? "1 6" : undefined}
          dot={false}
          activeDot={{ r: 4, fill: color, stroke: "var(--color-bg)", strokeWidth: 2 }}
          isAnimationActive={props.animated === false ? false : "auto"}
          animationDuration={500}
        />
      )}
    />
  );
}

export interface AreaChartProps<Item> extends ChartProps<Item> {
  /** Series stand on top of each other, so the upper edge is their sum. */
  stacked?: boolean;
}

/** Lines with a filled area: one main number over time, or parts of a sum. */
export function AreaChart<Item extends object>({ stacked = false, ...props }: AreaChartProps<Item>) {
  return (
    <Plot
      {...props}
      draw={(series, color) => (
        <Area
          key={series.key}
          type="monotone"
          dataKey={series.key as string}
          name={series.label}
          stackId={stacked ? "all" : undefined}
          stroke={color}
          strokeWidth={2}
          fill={color}
          fillOpacity={stacked ? 0.3 : 0.12}
          activeDot={{ r: 4, fill: color, stroke: "var(--color-bg)", strokeWidth: 2 }}
          isAnimationActive={props.animated === false ? false : "auto"}
          animationDuration={500}
        />
      )}
    />
  );
}

export interface BarChartProps<Item> extends ChartProps<Item> {
  /** One bar for all series instead of bars side by side. */
  stacked?: boolean;
  /** Bars go to the right. Better for long names. */
  horizontal?: boolean;
}

/** Bars: comparing separate things or periods. */
export function BarChart<Item extends object>({
  stacked = false,
  horizontal = false,
  ...props
}: BarChartProps<Item>) {
  const last = props.series.length - 1;

  return (
    <Plot
      {...props}
      bars
      horizontal={horizontal}
      draw={(series, color, index) => (
        <Bar
          key={series.key}
          dataKey={series.key as string}
          name={series.label}
          stackId={stacked ? "all" : undefined}
          fill={color}
          maxBarSize={horizontal ? 20 : 32}
          // Only the end of the whole bar is round, and its parts have a gap between them.
          shape={(bar: BarShapeProps) => (
            <BarShape
              {...bar}
              horizontal={horizontal}
              round={!stacked || index === last}
              gap={stacked && index > 0 ? 2 : 0}
            />
          )}
          isAnimationActive={props.animated === false ? false : "auto"}
          animationDuration={500}
        />
      )}
    />
  );
}

function BarShape({
  x,
  y,
  width,
  height,
  fill,
  horizontal,
  round,
  gap,
}: BarShapeProps & { horizontal: boolean; round: boolean; gap: number }) {
  const end = round ? 4 : 0;

  return (
    <Rectangle
      x={horizontal ? x + gap : x}
      y={y}
      width={horizontal ? Math.max(0, width - gap) : width}
      height={horizontal ? height : Math.max(0, height - gap)}
      fill={fill}
      radius={horizontal ? [0, end, end, 0] : [end, end, 0, 0]}
    />
  );
}

/** Everything that lines, areas and bars have in common. */
function Plot<Item extends object>({
  data,
  x,
  series,
  grid = true,
  axis = true,
  max,
  format,
  legend = series.length > 1,
  animated: _,
  bars = false,
  horizontal = false,
  draw,
  className,
  ...props
}: ChartProps<Item> & {
  bars?: boolean;
  horizontal?: boolean;
  draw: (series: ChartSeries<Item>, color: string, index: number) => ReactNode;
}) {
  const colorOf = (item: ChartSeries<Item>, index: number) => item.color ?? shadeOf(index);
  // Under the pointer bars get a light strip, and lines get a thin line.
  const Root = bars ? BarRoot : ComposedChart;
  const names = { dataKey: x as string, tickLine: false, axisLine: false, tick } as const;
  const numbers = {
    type: "number",
    tickLine: false,
    axisLine: false,
    tick,
    tickFormatter: format ?? compact.format,
    hide: !axis,
    domain: [0, max ?? "auto"],
  } as const;

  return (
    <Frame
      legend={legend && series.map((item, index) => [item.label, colorOf(item, index)])}
      className={className}
      {...props}
    >
      <ResponsiveContainer initialDimension={{ width: 1, height: 1 }}>
        <Root
          data={data}
          layout={horizontal ? "vertical" : "horizontal"}
          barGap={2}
          margin={{ top: 8, right: horizontal ? 16 : 8, bottom: 0, left: axis || horizontal ? 0 : 8 }}
        >
          {grid && (
            <CartesianGrid
              vertical={horizontal}
              horizontal={!horizontal}
              stroke="var(--color-line)"
            />
          )}
          {horizontal ? (
            <>
              <XAxis {...numbers} />
              <YAxis {...names} type="category" width="auto" />
            </>
          ) : (
            <>
              <XAxis {...names} tickMargin={8} minTickGap={16} />
              <YAxis {...numbers} width="auto" />
            </>
          )}
          <Tooltip
            cursor={bars ? { fill: "var(--color-soft)", stroke: "none" } : { stroke: "var(--color-field)" }}
            isAnimationActive={false}
            content={({ active, payload, label }) => (
              <Hint active={active} payload={payload} label={label} format={format} />
            )}
          />
          {series.map((item, index) => draw(item, colorOf(item, index), index))}
        </Root>
      </ResponsiveContainer>
      {/* The same numbers for screen readers. */}
      <div className="sr-only"><table>
        <thead>
          <tr>
            <th>{x}</th>
            {series.map(({ key, label }) => (
              <th key={key}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <th>{String(item[x])}</th>
              {series.map(({ key }) => (
                <td key={key}>{item[key] == null ? "" : (format ?? full.format)(Number(item[key]))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table></div>
    </Frame>
  );
}

export interface PiePart {
  label: string;
  value: number;
  /** Any CSS color. Without it the parts take shades of the main color in turn. */
  color?: string;
}

export interface PieChartProps extends CommonProps {
  /** The biggest part goes first. More than five are hard to read: join the small ones. */
  data: PiePart[];
  /** What stands in the middle of the ring, for example the sum. */
  children?: ReactNode;
}

/** A ring: the parts of one whole. */
export function PieChart({
  data,
  format,
  legend = true,
  animated = true,
  className,
  children,
  ...props
}: PieChartProps) {
  const sum = data.reduce((total, { value }) => total + value, 0);
  const parts = data.map((part, index) => ({ ...part, fill: part.color ?? shadeOf(index) }));

  return (
    <Frame
      legend={
        legend &&
        parts.map(({ label, value, fill }) => [
          label,
          fill,
          `${Math.round((value / (sum || 1)) * 100)}%`,
        ])
      }
      className={className}
      {...props}
    >
      {/* It goes first, so the hint is above it. */}
      {children && (
        <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          {children}
        </div>
      )}
      <ResponsiveContainer initialDimension={{ width: 1, height: 1 }}>
        <PieRoot margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <Tooltip
            isAnimationActive={false}
            wrapperClassName="z-10"
            content={({ active, payload, label }) => (
              <Hint active={active} payload={payload} label={label} format={format} />
            )}
          />
          <Pie
            data={parts}
            dataKey="value"
            nameKey="label"
            innerRadius="68%"
            outerRadius="100%"
            startAngle={90}
            endAngle={-270}
            stroke="none"
            paddingAngle={data.length > 1 ? 1.5 : 0}
            shape={(part) => <Sector {...part} cornerRadius={3} />}
            isAnimationActive={animated ? "auto" : false}
            animationDuration={500}
          />
        </PieRoot>
      </ResponsiveContainer>
    </Frame>
  );
}

export interface SmallChartProps extends Omit<ComponentProps<"svg">, "values"> {
  /** From the oldest number to the newest. */
  values: number[];
}

/** A line without axes for a row of a list or a table. Its color is the color of the text. */
export function SmallChart({ values, className, ...props }: SmallChartProps) {
  const min = Math.min(...values);
  const max = Math.max(...values);

  // The place of a number in the picture: 96 wide, 28 high, with 3 free at the edges.
  const x = (index: number) => 3 + (index / Math.max(1, values.length - 1)) * 90;
  const y = (value: number) => 25 - ((value - min) / (max - min || 1)) * 22;

  return (
    <svg
      viewBox="0 0 96 28"
      fill="none"
      aria-hidden="true"
      className={twMerge("h-7 w-24 shrink-0 text-primary", className)}
      {...props}
    >
      <polyline
        points={values.map((value, index) => `${x(index)},${y(value)}`).join(" ")}
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* A dot. As a line without length it keeps its size in a big chart. */}
      <path
        d={`M${x(values.length - 1)} ${y(values.at(-1) ?? 0)}h0`}
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// From an empty day to one of the best.
const levels = ["bg-soft", "bg-primary/25", "bg-primary/45", "bg-primary/70", "bg-primary"];

export interface CalendarChartProps extends Omit<ComponentProps<"div">, "children"> {
  /** The first day, for example "2026-06-29". It has to be a Monday: a column is a week. */
  start: string;
  /** A number for every day, starting from the first one. */
  values: number[];
  /** What you count, for example "orders". */
  unit: string;
}

/** Days as squares: the brighter the day, the bigger the number. Point at a day to see it. */
export function CalendarChart({ start, values, unit, className, ...props }: CalendarChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...values, 1);
  const best = values.indexOf(Math.max(...values));

  const nameOf = (day: number) => {
    const date = new Date(start);
    date.setUTCDate(date.getUTCDate() + day);
    const name = date.toLocaleDateString("en-US", { day: "numeric", month: "short", timeZone: "UTC" });
    return `${name}, ${full.format(values[day] ?? 0)} ${unit}`;
  };

  return (
    <div className={twMerge("@container grid w-full gap-3 text-fg", className)} {...props}>
      <div
        role="img"
        aria-label={`Best day: ${nameOf(best)}`}
        onPointerLeave={() => setActive(null)}
        className="grid auto-cols-fr grid-flow-col grid-rows-7"
      >
        {values.map((value, day) => (
          // The gaps belong to the days, so the text below does not blink between two squares.
          <span key={day} onPointerEnter={() => setActive(day)} className="p-px @xl:p-0.5">
            <span
              className={twMerge(
                "block aspect-square rounded-[2px] @xl:rounded-(--jasro-radius-sm)",
                levels[Math.ceil((value / max) * 4)],
                day === active && "outline-2 outline-offset-1 outline-primary",
              )}
            />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-1 text-xs text-muted">
        <span className="mr-auto tabular-nums">
          {active === null ? `Best day: ${nameOf(best)}` : nameOf(active)}
        </span>
        <span aria-hidden="true" className="contents">
          Less
          {levels.map((level) => (
            <span key={level} className={twMerge("size-3 rounded-[3px]", level)} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}

function Frame({
  legend,
  className,
  children,
  ...props
}: ComponentProps<"div"> & { legend: false | string[][] }) {
  return (
    <div
      className={twMerge(
        `flex h-64 w-full min-w-0 flex-col gap-3 text-fg [&_.recharts-surface]:outline-none
        [&_.recharts-surface]:focus-visible:outline-2 [&_.recharts-surface]:focus-visible:outline-primary
        [&_.recharts-surface]:rounded-(--jasro-radius-sm) [&_.recharts-sector]:outline-none`,
        className,
      )}
      {...props}
    >
      <div className="relative min-h-0 flex-1">{children}</div>
      {legend && (
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted">
          {legend.map(([label, color, value]) => (
            <li key={label} className="flex items-center gap-1.5">
              <span
                style={{ backgroundColor: color }}
                className="size-2.5 shrink-0 rounded-[3px]"
              />
              {label}
              {value && <span className="font-medium text-fg tabular-nums">{value}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Hint({
  active,
  payload,
  label,
  format = full.format,
}: Pick<TooltipContentProps, "active" | "payload" | "label"> & Pick<CommonProps, "format">) {
  if (!active || payload.length === 0) return null;

  return (
    <div className="grid min-w-32 gap-1.5 rounded-(--jasro-radius) border border-line bg-bg px-3 py-2 text-xs text-fg shadow-lg shadow-black/10">
      {label !== undefined && <p className="font-medium">{label}</p>}
      {payload.map(({ name, value, color, payload: item }) => (
        <p key={String(name)} className="flex items-center gap-2">
          <span
            style={{ backgroundColor: item?.fill ?? color }}
            className="h-0.5 w-3 shrink-0 rounded-full"
          />
          <span className="text-muted">{name}</span>
          <span className="ml-auto pl-3 font-medium tabular-nums">{format(Number(value))}</span>
        </p>
      ))}
    </div>
  );
}
