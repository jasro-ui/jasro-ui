import { Card } from "@jasro/card.tsx";

export default function CardGrid() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Card>
        <p className="text-sm">Visitors</p>
        <p className="mt-1 text-2xl font-semibold">8,420</p>
      </Card>
      <Card>
        <p className="text-sm">Orders</p>
        <p className="mt-1 text-2xl font-semibold">312</p>
      </Card>
    </div>
  );
}
