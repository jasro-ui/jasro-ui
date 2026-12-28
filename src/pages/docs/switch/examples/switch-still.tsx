import { Switch } from "@jasro/switch.tsx";

export default function SwitchStill() {
  return (
    <label className="flex items-center gap-2.5 text-sm">
      <Switch defaultChecked animated={false} />
      Dark theme
    </label>
  );
}
