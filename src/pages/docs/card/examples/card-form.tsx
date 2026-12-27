import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";
import { Input } from "@jasro/input.tsx";

export default function CardForm() {
  return (
    <Card className="w-full max-w-sm">
      <label className="grid gap-2 text-sm font-medium">
        Project name
        <Input placeholder="My project" />
      </label>
      <Button className="mt-4 w-full">Create project</Button>
    </Card>
  );
}
