import { Switch } from "@jasro/switch.tsx";

export default function SwitchDemo() {
  return (
    <label className="flex items-center gap-2.5 text-sm">
      <Switch defaultChecked />
      Dark theme
    </label>
  );
}
