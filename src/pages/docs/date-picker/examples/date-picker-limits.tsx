import { DatePicker } from "@jasro/date-picker.tsx";
import { Label } from "@jasro/label.tsx";

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

export default function DatePickerLimits() {
  return (
    <div className="grid w-full max-w-60 gap-2">
      <Label htmlFor="date-delivery">Delivery</Label>
      <DatePicker id="date-delivery" min={new Date()} isDisabled={isWeekend} />
    </div>
  );
}
