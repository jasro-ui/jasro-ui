import { PasswordInput } from "@jasro/input.tsx";
import { Label } from "@jasro/label.tsx";

export default function InputPassword() {
  return (
    <div className="grid w-full max-w-72 gap-2">
      <Label htmlFor="input-password">Password</Label>
      <PasswordInput id="input-password" autoComplete="new-password" />
    </div>
  );
}
