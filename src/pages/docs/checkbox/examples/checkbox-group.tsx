import { Checkbox } from "@jasro/checkbox.tsx";
import { useState } from "react";

const files = ["Report.pdf", "Photo.png", "Notes.txt"];

export default function CheckboxGroup() {
  const [selected, setSelected] = useState(["Report.pdf"]);
  const all = selected.length === files.length;

  return (
    <fieldset className="grid gap-3 text-sm">
      <legend className="sr-only">Files</legend>
      <label className="flex items-center gap-2.5 font-medium">
        <Checkbox
          checked={all}
          indeterminate={selected.length > 0 && !all}
          onChange={() => setSelected(all ? [] : files)}
        />
        All files
      </label>
      {files.map((file) => (
        <label key={file} className="ml-7 flex items-center gap-2.5">
          <Checkbox
            checked={selected.includes(file)}
            onChange={(event) =>
              setSelected(
                event.target.checked
                  ? [...selected, file]
                  : selected.filter((name) => name !== file),
              )
            }
          />
          {file}
        </label>
      ))}
    </fieldset>
  );
}
