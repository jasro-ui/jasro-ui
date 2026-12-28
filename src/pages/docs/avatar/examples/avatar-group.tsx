import { Avatar, AvatarGroup } from "@jasro/avatar.tsx";

export default function AvatarGroupExample() {
  return (
    <AvatarGroup>
      <Avatar name="Aziza Karimova" />
      <Avatar name="Timur Aliev" />
      <Avatar name="Malika Yusupova" />
      <Avatar name="5 more people">+5</Avatar>
    </AvatarGroup>
  );
}
