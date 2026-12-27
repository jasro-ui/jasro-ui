import { Radio } from "@jasro/radio.tsx";

export default function RadioDemo() {
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-3 text-sm font-medium">Delivery</legend>
      <label className="flex items-center gap-2.5 text-sm">
        <Radio name="delivery" value="courier" defaultChecked />
        Courier
      </label>
      <label className="flex items-center gap-2.5 text-sm">
        <Radio name="delivery" value="pickup" />
        Pickup point
      </label>
    </fieldset>
  );
}
