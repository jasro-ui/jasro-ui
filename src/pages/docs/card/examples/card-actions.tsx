import { Button } from "@jasro/button.tsx";
import { Card } from "@jasro/card.tsx";

export default function CardActions() {
  return (
    <Card className="w-full max-w-sm">
      <h3 className="font-semibold">Leave without saving?</h3>
      <p className="mt-2 text-sm">Your changes to this page will be lost.</p>
      <div className="mt-5 flex gap-2">
        <Button>Save</Button>
        <Button variant="ghost">Leave</Button>
      </div>
    </Card>
  );
}
