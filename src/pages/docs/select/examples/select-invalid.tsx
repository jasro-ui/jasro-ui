import { Select, SelectItem } from "@jasro/select.tsx";

export default function SelectInvalid() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      <Select placeholder="No role" aria-invalid aria-label="Role" aria-describedby="role-error">
        <SelectItem value="editor">Editor</SelectItem>
        <SelectItem value="viewer">Viewer</SelectItem>
      </Select>
      <p id="role-error" className="text-sm text-danger">
        Choose a role for the new member.
      </p>
    </div>
  );
}
