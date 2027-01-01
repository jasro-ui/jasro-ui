"use client";

import { type ComponentProps, useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Badge } from "../badge";
import { Button } from "../button";
import { Card } from "../card";
import { AreaChart } from "../chart";
import { Odometer } from "../odometer";
import { Heading } from "../typography";

export interface Chart07Props extends Omit<ComponentProps<"div">, "children"> {
  heading?: string;
  /** Gives the load right now, from 0 to 100. It is called every second: ask your server here. */
  getLoad?: () => number | Promise<number>;
}

// An example: the numbers of the last seconds, and a random one instead of a server.
const example = [
  42, 45, 51, 54, 50, 47, 52, 58, 55, 49, 44, 40, 38, 41, 36, 33, 30, 34, 31, 28, 33, 38, 36, 41,
  45, 43, 48, 53, 57, 54, 50, 52, 47, 43, 45, 40, 37, 39, 35, 38,
];
const randomLoad = () => Math.round(35 + Math.random() * 25);

/** The load of a server right now: every second a new number comes, and the oldest one leaves. */
export function Chart07({
  heading = "Server load",
  getLoad = randomLoad,
  className,
  ...props
}: Chart07Props) {
  const [loads, setLoads] = useState(example);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;

    const timer = setInterval(async () => {
      const load = await getLoad();
      setLoads((all) => [...all.slice(1), load]);
    }, 1000);
    return () => clearInterval(timer);
  }, [paused, getLoad]);

  const now = loads.at(-1)!;
  const average = Math.round(loads.reduce((sum, load) => sum + load, 0) / loads.length);
  const highest = Math.max(...loads);

  const data = loads.map((load, index) => {
    const seconds = loads.length - 1 - index;
    return { time: seconds === 0 ? "Now" : `${seconds}s ago`, load };
  });

  return (
    <div className={twMerge("@container w-full text-fg", className)} {...props}>
      <Card className="grid gap-4 p-4 @xl:p-6">
        <header className="flex items-center gap-2">
          <Heading size={4}>{heading}</Heading>
          <Badge variant={paused ? "outline" : "primary"}>{paused ? "Paused" : "Live"}</Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPaused(!paused)}
            className="ml-auto"
          >
            {paused ? "Resume" : "Pause"}
          </Button>
        </header>

        <dl className="flex gap-8">
          <Stat title="Now" value={now} />
          <Stat title="Average" value={average} />
          <Stat title="Highest" value={highest} />
        </dl>

        <AreaChart
          data={data}
          x="time"
          series={[{ key: "load", label: "Load" }]}
          format={(value) => `${value}%`}
          max={100}
          animated={false}
          className="h-56"
        />
      </Card>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div>
      <dt className="text-sm text-muted">{title}</dt>
      <dd className="text-2xl/8 font-semibold tabular-nums">
        <Odometer value={`${value}%`} />
      </dd>
    </div>
  );
}
