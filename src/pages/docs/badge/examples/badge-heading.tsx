import { Badge } from "@jasro/badge.tsx";

export default function BadgeHeading() {
  return (
    <h3 className="flex items-center gap-2 text-lg font-semibold">
      Reports <Badge variant="outline">Beta</Badge>
    </h3>
  );
}
