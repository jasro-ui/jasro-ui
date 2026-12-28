import { Text } from "@jasro/typography.tsx";

export default function TypographyText() {
  return (
    <div className="grid max-w-md gap-4">
      <Text size="lg">lg, 18px: for the first lines of a page.</Text>
      <Text>md, 16px: for articles and descriptions.</Text>
      <Text size="sm">sm, 14px: for interfaces: forms, cards and tables.</Text>
      <Text size="xs">xs, 12px: for dates and captions.</Text>
    </div>
  );
}
