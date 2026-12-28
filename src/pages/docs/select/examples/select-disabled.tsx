import { Select, SelectItem } from "@jasro/select.tsx";

export default function SelectDisabled() {
  return (
    <Select className="max-w-60" defaultValue="usd" disabled aria-label="Currency">
      <SelectItem value="usd">US dollar</SelectItem>
    </Select>
  );
}
