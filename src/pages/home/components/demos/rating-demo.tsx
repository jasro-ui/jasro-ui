import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { useState } from "react";

import { m } from "@/paraglide/messages.js";

export function RatingDemo() {
  const [rating, setRating] = useState<number>();

  return (
    <Card>
      <h3 className="text-base font-medium">{m.rating_title()}</h3>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((value) => (
          <Button
            key={value}
            variant={value === rating ? "primary" : "soft"}
            aria-pressed={value === rating}
            onClick={() => setRating(value)}
          >
            {value}
          </Button>
        ))}
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {rating ? m.rating_done({ rating }) : m.rating_hint()}
      </p>
    </Card>
  );
}
