import { Card } from "@jasro/card.tsx";

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <h3 className="font-semibold">Weekly summary</h3>
      <p className="mt-2 text-sm">You finished 12 tasks and closed 3 projects.</p>
    </Card>
  );
}
