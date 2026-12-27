import { Badge } from "@jasro/badge.tsx";

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>New</Badge>
      <Badge variant="soft">Draft</Badge>
      <Badge variant="outline">v0.2</Badge>
    </div>
  );
}
