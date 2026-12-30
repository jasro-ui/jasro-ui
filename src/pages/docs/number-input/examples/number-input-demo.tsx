import { Label } from "@jasro/label.tsx";
import { NumberInput } from "@jasro/number-input.tsx";

export default function NumberInputDemo() {
  return (
    <Label className="grid w-32 gap-2">
      Guests
      <NumberInput defaultValue={2} min={1} max={10} />
    </Label>
  );
}
