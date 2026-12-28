import { Avatar } from "@jasro/avatar.tsx";
import { UserIcon } from "lucide-react";

export default function AvatarIcon() {
  return (
    <Avatar name="Guest" size="lg">
      <UserIcon />
    </Avatar>
  );
}
