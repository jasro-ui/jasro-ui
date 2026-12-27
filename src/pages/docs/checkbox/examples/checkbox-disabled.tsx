import { Checkbox } from "@jasro/checkbox.tsx";

export default function CheckboxDisabled() {
  return (
    <div className="grid gap-3">
      <label className="flex items-center gap-2.5 text-sm">
        <Checkbox disabled />
        Export to PDF
      </label>
      <label className="flex items-center gap-2.5 text-sm">
        <Checkbox disabled defaultChecked />
        Security alerts
      </label>
    </div>
  );
}
