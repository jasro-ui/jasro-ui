import { Label } from "@jasro/label.tsx";
import { NumberInput } from "@jasro/number-input.tsx";

export default function NumberInputFormat() {
  return (
    <div className="flex flex-wrap gap-4">
      <Label className="grid w-40 gap-2">
        Price
        <NumberInput
          defaultValue={49.9}
          min={0}
          step={0.1}
          format={{ style: "currency", currency: "USD" }}
        />
      </Label>
      <Label className="grid w-32 gap-2">
        Discount
        <NumberInput
          defaultValue={0.15}
          min={0}
          max={1}
          step={0.05}
          format={{ style: "percent" }}
        />
      </Label>
    </div>
  );
}
