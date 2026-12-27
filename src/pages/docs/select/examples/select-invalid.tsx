import { Select } from "@jasro/select.tsx";

export default function SelectInvalid() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      <Select defaultValue="" aria-invalid aria-label="Role" aria-describedby="role-error">
        <option value="">No role</option>
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </Select>
      <p id="role-error" className="text-sm text-danger">
        Choose a role for the new member.
      </p>
    </div>
  );
}
