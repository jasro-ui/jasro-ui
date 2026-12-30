import { PieChart } from "@jasro/chart.tsx";

const data = [
  { label: "Search", value: 2910 },
  { label: "Direct", value: 1708 },
  { label: "Social networks", value: 1139 },
  { label: "Other", value: 570 },
];

export default function ChartPie() {
  return (
    <PieChart data={data} className="h-72 max-w-xs">
      <span className="text-2xl/8 font-semibold">6,327</span>
      <span className="text-xs text-muted">visits</span>
    </PieChart>
  );
}
