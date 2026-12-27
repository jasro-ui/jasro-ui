import { Input } from "@jasro/input.tsx";

export default function InputDisabled() {
  return <Input className="max-w-sm" disabled defaultValue="Free plan" aria-label="Plan" />;
}
