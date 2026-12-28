import { RadioCard, RadioCards } from "@jasro/radio.tsx";

export default function RadioCardsTraceExample() {
  return (
    <RadioCards
      name="plan"
      animation="trace"
      aria-label="Plan"
      className="w-full max-w-lg sm:grid-cols-3"
    >
      <RadioCard value="free" defaultChecked>
        <span className="font-medium">Free</span>
        <span className="mt-1 block text-muted">3 projects</span>
      </RadioCard>
      <RadioCard value="pro">
        <span className="font-medium">Pro</span>
        <span className="mt-1 block text-muted">20 projects</span>
      </RadioCard>
      <RadioCard value="team">
        <span className="font-medium">Team</span>
        <span className="mt-1 block text-muted">No limits</span>
      </RadioCard>
    </RadioCards>
  );
}
