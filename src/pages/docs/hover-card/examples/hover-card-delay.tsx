import { HoverCard, HoverCardContent, HoverCardTrigger } from "@jasro/hover-card.tsx";

export default function HoverCardDelay() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#terms" delay={100} closeDelay={100}>
        Terms
      </HoverCardTrigger>
      <HoverCardContent side="right">A short summary of the page behind the link.</HoverCardContent>
    </HoverCard>
  );
}
