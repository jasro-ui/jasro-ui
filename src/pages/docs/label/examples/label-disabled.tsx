import { Label } from "@jasro/label.tsx";
import { Switch } from "@jasro/switch.tsx";

export default function LabelDisabled() {
  return (
    <Label className="flex items-center gap-2.5">
      <Switch disabled />
      Sync over mobile data
    </Label>
  );
}
