import { Separator } from "@jasro/separator.tsx";
import { Text } from "@jasro/typography.tsx";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm">
      <Text size="sm">Your plan is Free.</Text>
      <Separator className="my-4" />
      <Text size="sm" muted>
        3 projects of 3 are used.
      </Text>
    </div>
  );
}
