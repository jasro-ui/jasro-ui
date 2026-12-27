import { Input } from "@jasro/input.tsx";

export default function InputInvalid() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Input aria-invalid defaultValue="aziza@" aria-label="Email" aria-describedby="email-error" />
      <p id="email-error" className="text-sm">
        Enter the full address, like aziza@example.com.
      </p>
    </div>
  );
}
