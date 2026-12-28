import { Card } from "@jasro/card.tsx";
import { Calendar } from "@jasro/date-picker.tsx";

export default function DatePickerCalendar() {
  return (
    <Card className="w-fit p-3">
      <Calendar />
    </Card>
  );
}
