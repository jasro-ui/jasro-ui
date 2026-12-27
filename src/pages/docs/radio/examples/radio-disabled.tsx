import { Radio } from "@jasro/radio.tsx";

export default function RadioDisabled() {
  return (
    <fieldset className="grid gap-3">
      <legend className="sr-only">Payment</legend>
      <label className="flex items-center gap-2.5 text-sm">
        <Radio name="payment" value="card" defaultChecked />
        Card
      </label>
      <label className="flex items-center gap-2.5 text-sm">
        <Radio name="payment" value="cash" disabled />
        Cash, not available in your city
      </label>
    </fieldset>
  );
}
