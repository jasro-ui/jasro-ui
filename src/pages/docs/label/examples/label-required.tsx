import { Input } from "@jasro/input.tsx";
import { Label } from "@jasro/label.tsx";

export default function LabelRequired() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="label-name" required>
        Full name
      </Label>
      <Input id="label-name" required autoComplete="name" />
    </div>
  );
}
