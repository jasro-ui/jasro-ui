import { Select } from "@jasro/select.tsx";

export default function SelectDemo() {
  return (
    <Select className="max-w-60" defaultValue="uz" aria-label="Country">
      <option value="kz">Kazakhstan</option>
      <option value="kg">Kyrgyzstan</option>
      <option value="tj">Tajikistan</option>
      <option value="uz">Uzbekistan</option>
    </Select>
  );
}
