import { AreaChart } from "@jasro/chart.tsx";

const data = [
  { month: "Jan", online: 4200, shop: 2400 },
  { month: "Feb", online: 3900, shop: 2900 },
  { month: "Mar", online: 5100, shop: 2700 },
  { month: "Apr", online: 5600, shop: 3300 },
  { month: "May", online: 5300, shop: 3900 },
  { month: "Jun", online: 6800, shop: 3600 },
  { month: "Jul", online: 7400, shop: 4100 },
  { month: "Aug", online: 8100, shop: 4600 },
];

export default function ChartStill() {
  return (
    <AreaChart
      data={data}
      x="month"
      series={[
        { key: "online", label: "Online" },
        { key: "shop", label: "In the shop" },
      ]}
      animated={false}
      className="h-72"
    />
  );
}
