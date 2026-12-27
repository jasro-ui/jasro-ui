import { Select } from "@jasro/select.tsx";

export default function SelectGroups() {
  return (
    <Select className="max-w-60" defaultValue="tashkent" aria-label="City">
      <optgroup label="Uzbekistan">
        <option value="samarkand">Samarkand</option>
        <option value="tashkent">Tashkent</option>
      </optgroup>
      <optgroup label="Kazakhstan">
        <option value="almaty">Almaty</option>
        <option value="astana">Astana</option>
      </optgroup>
    </Select>
  );
}
