import { Switch } from "@jasro/switch.tsx";

export default function SwitchSettings() {
  return (
    <div className="w-full max-w-md divide-y divide-line rounded-(--jasro-radius) border border-line text-sm">
      <label className="flex items-center justify-between gap-6 p-4">
        <span>
          <span className="font-medium">Notifications</span>
          <span className="mt-1 block text-muted">New messages and replies.</span>
        </span>
        <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between gap-6 p-4">
        <span>
          <span className="font-medium">Sound</span>
          <span className="mt-1 block text-muted">Play a sound with each notification.</span>
        </span>
        <Switch />
      </label>
    </div>
  );
}
