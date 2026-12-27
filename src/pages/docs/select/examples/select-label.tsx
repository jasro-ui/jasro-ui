import { Select } from "@jasro/select.tsx";

export default function SelectLabel() {
  return (
    <label className="grid w-full max-w-60 gap-2 text-sm font-medium">
      Language
      <Select defaultValue="">
        <option value="" disabled>
          Choose a language
        </option>
        <option value="en">English</option>
        <option value="ru">Русский</option>
        <option value="uz">O‘zbekcha</option>
      </Select>
    </label>
  );
}
