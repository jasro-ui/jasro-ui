import { Button } from "@jasro/button.tsx";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button>Publish</Button>
      <Button variant="soft">Save draft</Button>
    </div>
  );
}
