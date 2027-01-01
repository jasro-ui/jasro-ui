import { NumberInput } from "../../number-input";

export interface CounterProps {
  /** What is counted, for screen readers. */
  title: string;
  value: number;
  max?: number;
  onChange: (value: number) => void;
}

/** How many things to take: a number between two buttons. */
export function Counter({ title, value, max = 10, onChange }: CounterProps) {
  return (
    <NumberInput
      aria-label={`Number: ${title}`}
      min={1}
      max={max}
      value={value}
      // While the field is empty, the old number stays.
      onValueChange={(next) => next !== null && onChange(next)}
      className="relative z-1 w-24 pointer-coarse:w-30"
    />
  );
}
