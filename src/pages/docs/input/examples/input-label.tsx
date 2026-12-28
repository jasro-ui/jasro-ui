import { Input } from "@jasro/input.tsx";

export default function InputLabel() {
  return (
    <label className="grid w-full max-w-sm gap-2 text-sm font-medium">
      Email
      <Input type="email" placeholder="you@example.com" />
    </label>
  );
}
