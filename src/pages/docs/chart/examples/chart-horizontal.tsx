import { BarChart } from "@jasro/chart.tsx";

const data = [
  { product: "Desk lamp", sold: 860 },
  { product: "Set of mugs", sold: 570 },
  { product: "Wool blanket", sold: 410 },
  { product: "Oak shelf", sold: 240 },
  { product: "Clay vase", sold: 180 },
];

export default function ChartHorizontal() {
  return <BarChart data={data} x="product" series={[{ key: "sold", label: "Sold" }]} horizontal />;
}
