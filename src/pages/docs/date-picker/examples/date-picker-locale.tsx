import { DatePicker } from "@jasro/date-picker.tsx";
import { Label } from "@jasro/label.tsx";

export default function DatePickerLocale() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      <Label htmlFor="date-birthday">День рождения</Label>
      <DatePicker
        id="date-birthday"
        locale="ru"
        format={{ dateStyle: "long" }}
        placeholder="Выберите дату"
        defaultValue={new Date(2004, 4, 17)}
        max={new Date()}
      />
    </div>
  );
}
