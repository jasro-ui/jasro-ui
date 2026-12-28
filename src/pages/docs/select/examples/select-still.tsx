import { Select, SelectItem } from "@jasro/select.tsx";

export default function SelectStill() {
  return (
    <Select className="max-w-60" defaultValue="uz" animated={false} aria-label="Country">
      <SelectItem value="kz">Kazakhstan</SelectItem>
      <SelectItem value="kg">Kyrgyzstan</SelectItem>
      <SelectItem value="tj">Tajikistan</SelectItem>
      <SelectItem value="uz">Uzbekistan</SelectItem>
    </Select>
  );
}
