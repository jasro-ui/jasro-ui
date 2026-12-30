import { Label } from "@jasro/label.tsx";
import { TagsInput } from "@jasro/tags-input.tsx";
import { useState } from "react";

const MAX = 3;

export default function TagsInputMax() {
  const [tags, setTags] = useState(["Lamps", "Chairs"]);

  return (
    <Label className="grid w-full max-w-sm gap-2">
      <span className="flex justify-between gap-2">
        Categories
        <span className="font-normal text-muted tabular-nums">
          {tags.length} of {MAX}
        </span>
      </span>
      <TagsInput value={tags} onValueChange={setTags} max={MAX} />
    </Label>
  );
}
