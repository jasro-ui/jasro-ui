import { Toggle } from "@jasro/toggle-group.tsx";
import { StarIcon } from "lucide-react";

export default function ToggleGroupSingle() {
  return (
    <Toggle>
      <StarIcon />
      Favorite
    </Toggle>
  );
}
