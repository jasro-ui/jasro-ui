import { NumberInput } from "@jasro/number-input.tsx";
import { Odometer } from "@jasro/odometer.tsx";
import { useState } from "react";

export default function OdometerFormat() {
  const [count, setCount] = useState(3);

  return (
    <div className="flex items-center gap-4">
      <NumberInput
        aria-label="How many"
        min={1}
        max={99}
        value={count}
        onValueChange={(next) => setCount(next ?? 1)}
        className="w-28"
      />
      <Odometer
        value={count * 24.5}
        format={{ style: "currency", currency: "USD" }}
        className="text-lg font-semibold"
      />
    </div>
  );
}
