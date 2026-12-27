import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { useState } from "react";

import { m } from "@/paraglide/messages.js";

const times = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
const busy = new Set(["12:00"]);

export function BookingDemo() {
  const [time, setTime] = useState("10:30");

  return (
    <Card>
      <h3 className="text-base font-medium">{m.booking_title()}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{m.booking_text()}</p>
      <div className="mt-5 grid grid-cols-3 gap-2">
        {times.map((item) => (
          <Button
            key={item}
            variant={item === time ? "primary" : "soft"}
            aria-pressed={item === time}
            disabled={busy.has(item)}
            onClick={() => setTime(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </Card>
  );
}
