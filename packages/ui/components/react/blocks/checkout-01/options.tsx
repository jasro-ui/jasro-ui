import { RadioCard, RadioCards } from "../../radio";
import { formatPrice } from "../product-card";
import type { CheckoutOption } from "./order";

export interface OptionsProps {
  name: string;
  options: CheckoutOption[];
  value?: string;
  onChange?: (id: string) => void;
}

export function Options({ name, options, value, onChange }: OptionsProps) {
  return (
    <RadioCards name={name} aria-label={name} className="grid gap-3">
      {options.map(({ id, title, text, price }) => (
        <RadioCard
          key={id}
          value={id}
          defaultChecked={id === value}
          onChange={() => onChange?.(id)}
          required
        >
          <span className="font-medium">{title}</span>
          {price !== undefined && <span className="tabular-nums"> · {formatPrice(price)}</span>}
          <span className="block text-muted">{text}</span>
        </RadioCard>
      ))}
    </RadioCards>
  );
}
