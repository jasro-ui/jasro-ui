import { Code, Heading, Text } from "@jasro/typography.tsx";

export default function TypographyDemo() {
  return (
    <article className="grid max-w-md gap-3">
      <Heading>Invite your team</Heading>
      <Text>
        Share a link and people join the project in a minute. They see the files at once and can
        leave comments.
      </Text>
      <Text size="sm" muted>
        The link lives for 7 days. To make a new one, run <Code>jasro invite</Code>.
      </Text>
    </article>
  );
}
