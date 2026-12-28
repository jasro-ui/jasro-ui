import { Select, SelectGroup, SelectItem } from "@jasro/select.tsx";

export default function SelectGroups() {
  return (
    <Select className="max-w-60" defaultValue="tashkent" aria-label="City">
      <SelectGroup label="Uzbekistan">
        <SelectItem value="samarkand">Samarkand</SelectItem>
        <SelectItem value="tashkent">Tashkent</SelectItem>
      </SelectGroup>
      <SelectGroup label="Kazakhstan">
        <SelectItem value="almaty">Almaty</SelectItem>
        <SelectItem value="astana">Astana</SelectItem>
      </SelectGroup>
    </Select>
  );
}
