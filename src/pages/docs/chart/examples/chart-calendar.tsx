import { CalendarChart } from "@jasro/chart.tsx";

// Half a year: a number for every day
const orders = Array.from({ length: 26 * 7 }, (_, day) =>
  Math.max(0, Math.round(6 + Math.sin(day * 1.7) * 3 + Math.sin(day / 15) * 4)),
);

export default function ChartCalendar() {
  return <CalendarChart start="2026-06-29" values={orders} unit="orders" />;
}
