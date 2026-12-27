import { Checkbox } from "@jasro/checkbox.tsx";

export default function CheckboxDescription() {
  return (
    <label className="flex max-w-sm gap-2.5 text-sm">
      <Checkbox className="mt-px" />
      <span>
        <span className="font-medium">Weekly summary</span>
        <span className="mt-1 block text-muted">
          One email on Monday with the numbers for the week.
        </span>
      </span>
    </label>
  );
}
