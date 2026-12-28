import { Kbd } from "@jasro/kbd.tsx";
import { Text } from "@jasro/typography.tsx";

export default function KbdText() {
  return (
    <Text size="sm">
      Press <Kbd>Ctrl</Kbd> + <Kbd>S</Kbd> to save the file.
    </Text>
  );
}
