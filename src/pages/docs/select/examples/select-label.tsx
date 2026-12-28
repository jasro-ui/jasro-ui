import { Label } from "@jasro/label.tsx";
import { Select, SelectItem } from "@jasro/select.tsx";

export default function SelectLabel() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      <Label htmlFor="select-language">Language</Label>
      <Select id="select-language" placeholder="Choose a language">
        <SelectItem value="en">English</SelectItem>
        <SelectItem value="ru">Русский</SelectItem>
        <SelectItem value="uz">O‘zbekcha</SelectItem>
      </Select>
    </div>
  );
}
