import { Input } from "@jasro/input.tsx";

export default function InputLabel() {
  return (
    <label className="grid w-full max-w-sm gap-2 text-sm font-medium">
      Full name
      <Input placeholder="Aziza Karimova" />
    </label>
  );
}
