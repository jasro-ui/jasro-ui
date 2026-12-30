import { SmallChart } from "@jasro/chart.tsx";

const rows = [
  { name: "Search", values: [610, 640, 625, 690, 720, 705, 760, 790, 830, 910] },
  { name: "Social networks", values: [210, 260, 240, 310, 290, 380, 350, 410, 460, 520] },
  { name: "Letters", values: [340, 320, 330, 300, 310, 280, 290, 260, 250, 215] },
];

export default function ChartSmall() {
  return (
    <ul className="w-full max-w-xs divide-y divide-line text-sm">
      {rows.map(({ name, values }) => (
        <li key={name} className="flex items-center justify-between gap-4 py-2">
          {name}
          <SmallChart values={values} />
        </li>
      ))}
    </ul>
  );
}
