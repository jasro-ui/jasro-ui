import { Checkbox } from "@jasro/checkbox.tsx";

export default function CheckboxInvalid() {
  return (
    <div className="grid gap-2">
      <label className="flex items-center gap-2.5 text-sm">
        <Checkbox aria-invalid aria-describedby="terms-error" />
        I agree to the terms
      </label>
      <p id="terms-error" className="text-sm text-danger">
        Agree to the terms to create an account.
      </p>
    </div>
  );
}
