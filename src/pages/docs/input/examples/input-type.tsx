import { Input } from "@jasro/input.tsx";

export default function InputType() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input type="password" placeholder="Password" aria-label="Password" />
      <Input type="number" placeholder="Quantity" aria-label="Quantity" />
      <Input type="date" aria-label="Date" />
    </div>
  );
}
