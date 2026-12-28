import { Avatar } from "@jasro/avatar.tsx";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@jasro/hover-card.tsx";
import { Text } from "@jasro/typography.tsx";

export default function HoverCardStill() {
  return (
    <Text>
      Written by{" "}
      <HoverCard>
        <HoverCardTrigger href="#aziza">Aziza Karimova</HoverCardTrigger>
        <HoverCardContent animated={false} className="flex gap-3">
          <Avatar name="Aziza Karimova" />
          <div className="grid gap-1">
            <Text size="sm" className="font-semibold">
              Aziza Karimova
            </Text>
            <Text size="sm" muted>
              Designer from Tashkent. 24 articles.
            </Text>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Text>
  );
}
