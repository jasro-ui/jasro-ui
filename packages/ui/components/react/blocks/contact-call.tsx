"use client";

import { type ComponentProps, useId, useState } from "react";
import { twMerge } from "tailwind-merge";
import { Alert } from "../alert";
import { Button } from "../button";
import { Card } from "../card";
import { DatePicker } from "../date-picker";
import { Input } from "../input";
import { Label } from "../label";
import { Toggle, ToggleGroup } from "../toggle-group";
import { Heading, Text } from "../typography";

// An example: put your own free hours here.
const times = ["10:00", "11:30", "14:00", "15:30", "17:00"];

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

export interface ContactCallProps extends Omit<ComponentProps<"div">, "children"> {
  /** Save the call here. Throw an Error to show its text, for example when the time is taken. */
  onBook?: (data: { date: Date; time: string; email: string }) => void | Promise<void>;
}

/** Choosing a day and an hour for a call. */
export function ContactCall({ onBook, className, ...props }: ContactCallProps) {
  const id = useId();
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);
  const day = date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  const onSubmit: ComponentProps<"form">["onSubmit"] = async (event) => {
    event.preventDefault();
    if (!date || !time) return;
    setError("");
    setLoading(true);
    try {
      await onBook?.({ date, time, email });
      setBooked(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={twMerge("grid w-full max-w-sm gap-6 p-6", className)} {...props}>
      <div role="status" className="grid gap-1">
        <Heading>{booked ? "See you!" : "Book a call"}</Heading>
        <Text size="sm" muted className="wrap-anywhere">
          {booked
            ? `${day}, ${time}. The link is on its way to ${email}.`
            : "Half an hour, free. We will show the product and answer your questions."}
        </Text>
      </div>

      {booked ? (
        <Button variant="outline" onClick={() => setBooked(false)} className="w-full">
          Change the time
        </Button>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-4">
          {error && <Alert variant="danger" title={error} />}
          <div className="grid gap-2">
            <Label htmlFor={`${id}-date`}>Day</Label>
            <DatePicker
              id={`${id}-date`}
              value={date}
              onValueChange={setDate}
              min={new Date()}
              isDisabled={isWeekend}
              className="w-full"
            />
          </div>
          <div className="grid gap-2">
            <span id={`${id}-time`} className="text-sm font-medium">
              Time
            </span>
            <ToggleGroup
              aria-labelledby={`${id}-time`}
              value={time ? [time] : []}
              onValueChange={([next]) => next && setTime(next)}
              className="grid w-full grid-cols-3"
            >
              {times.map((item) => (
                <Toggle key={item} value={item} className="tabular-nums">
                  {item}
                </Toggle>
              ))}
            </ToggleGroup>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`${id}-email`}>Email</Label>
            <Input
              id={`${id}-email`}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <Button
            type="submit"
            size="lg"
            loading={loading}
            disabled={!date || !time}
            className="w-full"
          >
            Book
          </Button>
        </form>
      )}
    </Card>
  );
}
