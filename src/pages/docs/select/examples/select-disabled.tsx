import { Select } from "@jasro/select.tsx";

export default function SelectDisabled() {
  return (
    <Select className="max-w-60" disabled aria-label="Currency">
      <option>US dollar</option>
    </Select>
  );
}
