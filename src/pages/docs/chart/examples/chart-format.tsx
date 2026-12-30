import { LineChart } from "@jasro/chart.tsx";

const data = [
  { day: "Mon", income: 820, costs: 540 },
  { day: "Tue", income: 930, costs: 610 },
  { day: "Wed", income: 1100, costs: 580 },
  { day: "Thu", income: 960, costs: 720 },
  { day: "Fri", income: 1290, costs: 690 },
  { day: "Sat", income: 1480, costs: 810 },
  { day: "Sun", income: 1210, costs: 760 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ChartFormat() {
  return (
    <LineChart
      data={data}
      x="day"
      series={[
        { key: "income", label: "Income", color: "#2f9e6e" },
        { key: "costs", label: "Costs", color: "#d9663b" },
      ]}
      format={(value) => money.format(value)}
    />
  );
}
