import { Text, TextLink } from "@jasro/typography.tsx";

export default function TypographyLink() {
  return (
    <div className="grid gap-3">
      <Text>
        By signing up you agree to the <TextLink href="#terms">terms</TextLink>.
      </Text>
      <TextLink href="#order" variant="hover">
        Order 1024
      </TextLink>
      <TextLink href="#contacts" variant="muted">
        Contacts
      </TextLink>
    </div>
  );
}
