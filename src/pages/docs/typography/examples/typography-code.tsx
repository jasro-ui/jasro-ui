import { Code, Text } from "@jasro/typography.tsx";

export default function TypographyCode() {
  return (
    <Text className="max-w-md">
      The colors are in <Code>jasro.css</Code>. Change <Code>--jasro-primary</Code> and all buttons
      will follow.
    </Text>
  );
}
