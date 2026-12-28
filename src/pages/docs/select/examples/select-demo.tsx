import { Select, SelectItem } from "@jasro/select.tsx";

export default function SelectDemo() {
  return (
    <Select className="max-w-60" defaultValue="uz" aria-label="Country">
      <SelectItem value="kz">Kazakhstan</SelectItem>
      <SelectItem value="kg">Kyrgyzstan</SelectItem>
      <SelectItem value="tj">Tajikistan</SelectItem>
      <SelectItem value="uz">Uzbekistan</SelectItem>
    </Select>
  );
}
