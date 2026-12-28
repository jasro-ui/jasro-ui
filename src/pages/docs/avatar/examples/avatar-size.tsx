import { Avatar } from "@jasro/avatar.tsx";

export default function AvatarSize() {
  return (
    <div className="flex items-end gap-3">
      <Avatar name="Aziza Karimova" size="xs" />
      <Avatar name="Aziza Karimova" size="sm" />
      <Avatar name="Aziza Karimova" size="md" />
      <Avatar name="Aziza Karimova" size="lg" />
      <Avatar name="Aziza Karimova" size="xl" />
    </div>
  );
}
