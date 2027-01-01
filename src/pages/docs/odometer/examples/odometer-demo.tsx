import { Button } from "@jasro/button.tsx";
import { Odometer } from "@jasro/odometer.tsx";
import { useState } from "react";

const values = [98, 324, 12480, 5630];

export default function OdometerDemo() {
  const [index, setIndex] = useState(0);

  return (
    <div className="flex flex-col items-center gap-5">
      <Odometer value={values[index]!} className="text-3xl font-semibold" />
      <Button variant="outline" size="sm" onClick={() => setIndex((index + 1) % values.length)}>
        Next number
      </Button>
    </div>
  );
}
