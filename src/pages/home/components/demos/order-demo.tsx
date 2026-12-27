import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { MinusIcon, PlusIcon } from "lucide-react";
import { useState } from "react";

import { m } from "@/paraglide/messages.js";

const items = [
  { id: "cappuccino", title: m.order_cappuccino, price: 4 },
  { id: "croissant", title: m.order_croissant, price: 3 },
];

export function OrderDemo() {
  const [counts, setCounts] = useState<Record<string, number>>({ cappuccino: 2, croissant: 1 });
  const total = items.reduce((sum, { id, price }) => sum + price * counts[id]!, 0);
  const change = (id: string, by: number) =>
    setCounts((current) => ({ ...current, [id]: current[id]! + by }));

  return (
    <Card>
      <h3 className="text-base font-medium">{m.order_title()}</h3>
      <ul className="mt-4 grid gap-3">
        {items.map(({ id, title, price }) => (
          <li key={id} className="flex items-center gap-3">
            <div className="mr-auto">
              <p className="text-sm font-medium">{title()}</p>
              <p className="text-sm text-muted-foreground">${price}</p>
            </div>
            <Button
              variant="soft"
              size="sm"
              iconOnly
              aria-label={`${m.order_less()}: ${title()}`}
              disabled={counts[id] === 0}
              onClick={() => change(id, -1)}
            >
              <MinusIcon />
            </Button>
            <span className="w-5 text-center text-sm tabular-nums">{counts[id]}</span>
            <Button
              variant="soft"
              size="sm"
              iconOnly
              aria-label={`${m.order_more()}: ${title()}`}
              disabled={counts[id] === 9}
              onClick={() => change(id, 1)}
            >
              <PlusIcon />
            </Button>
          </li>
        ))}
      </ul>
      <Button className="mt-5 w-full" disabled={total === 0}>
        {m.order_submit({ total: `$${total}` })}
      </Button>
    </Card>
  );
}
