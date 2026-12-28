import { Heading } from "@jasro/typography.tsx";

export default function TypographyHeadings() {
  return (
    <div className="grid gap-4">
      <Heading level={1}>Heading 1, 36px</Heading>
      <Heading level={2}>Heading 2, 24px</Heading>
      <Heading level={3}>Heading 3, 18px</Heading>
      <Heading level={4}>Heading 4, 16px</Heading>
    </div>
  );
}
