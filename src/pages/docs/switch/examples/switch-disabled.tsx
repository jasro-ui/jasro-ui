import { Switch } from "@jasro/switch.tsx";

export default function SwitchDisabled() {
  return (
    <div className="grid gap-3">
      <label className="flex items-center gap-2.5 text-sm">
        <Switch disabled />
        Beta features
      </label>
      <label className="flex items-center gap-2.5 text-sm">
        <Switch disabled defaultChecked />
        Two-step sign in, required by your team
      </label>
    </div>
  );
}
