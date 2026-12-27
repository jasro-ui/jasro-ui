import { Checkbox } from "@jasro/checkbox.tsx";
import { Label } from "@jasro/label.tsx";

export default function LabelCheckbox() {
  return (
    <Label className="flex items-center gap-2.5">
      <Checkbox />
      Remember me
    </Label>
  );
}
