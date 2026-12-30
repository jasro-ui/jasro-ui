import { Rating } from "@jasro/rating.tsx";
import { Text } from "@jasro/typography.tsx";

export default function RatingReadOnly() {
  return (
    <div className="flex items-center gap-2">
      <Rating readOnly value={4.6} />
      <Text size="sm" muted>
        4.6, 128 reviews
      </Text>
    </div>
  );
}
