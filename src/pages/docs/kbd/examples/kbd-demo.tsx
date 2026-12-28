import { Kbd } from "@jasro/kbd.tsx";

export default function KbdDemo() {
  return (
    <div className="flex items-center gap-2">
      <Kbd>Esc</Kbd>
      <Kbd>Tab</Kbd>
      <Kbd>Ctrl K</Kbd>
      <Kbd>⌘ K</Kbd>
    </div>
  );
}
