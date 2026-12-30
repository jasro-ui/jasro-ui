import { Label } from "@jasro/label.tsx";
import { TagsInput } from "@jasro/tags-input.tsx";

export default function TagsInputDemo() {
  return (
    <Label className="grid w-full max-w-sm gap-2">
      Skills
      <TagsInput defaultValue={["React", "Design"]} placeholder="Add a skill" />
    </Label>
  );
}
