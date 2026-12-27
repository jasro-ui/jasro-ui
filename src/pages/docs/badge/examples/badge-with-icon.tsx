import { Badge } from "@jasro/badge.tsx";
import { CheckIcon } from "lucide-react";

export default function BadgeWithIcon() {
  return (
    <Badge variant="soft">
      <CheckIcon size={12} />
      Paid
    </Badge>
  );
}
