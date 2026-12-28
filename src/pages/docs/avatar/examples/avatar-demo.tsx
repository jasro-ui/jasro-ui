import { Avatar } from "@jasro/avatar.tsx";

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar name="Aziza Karimova" src="/favicon.svg" />
      <Avatar name="Aziza Karimova" />
      <Avatar name="Timur" />
    </div>
  );
}
