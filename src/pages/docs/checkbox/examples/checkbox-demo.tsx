import { Checkbox } from "@jasro/checkbox.tsx";

export default function CheckboxDemo() {
  return (
    <label className="flex items-center gap-2.5 text-sm">
      <Checkbox defaultChecked />
      Email me about new components
    </label>
  );
}
