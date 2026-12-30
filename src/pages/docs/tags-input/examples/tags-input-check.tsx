import { Label } from "@jasro/label.tsx";
import { TagsInput } from "@jasro/tags-input.tsx";

const isEmail = (text: string) => /^\S+@\S+\.\S+$/.test(text);

export default function TagsInputCheck() {
  return (
    <Label className="grid w-full max-w-sm gap-2">
      Invite people
      <TagsInput
        defaultValue={["aziza@example.com"]}
        placeholder="name@example.com"
        validate={(tag) => (isEmail(tag) ? undefined : "This does not look like an email")}
      />
    </Label>
  );
}
