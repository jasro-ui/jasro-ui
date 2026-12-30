import { TagsInput } from "@jasro/tags-input.tsx";

export default function TagsInputDisabled() {
  return (
    <TagsInput
      aria-label="Skills"
      disabled
      defaultValue={["React", "Design"]}
      className="max-w-sm"
    />
  );
}
