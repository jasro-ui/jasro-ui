import { NumberInput } from "@jasro/number-input.tsx";

export default function NumberInputDisabled() {
  return <NumberInput aria-label="Guests" defaultValue={2} disabled className="w-32" />;
}
