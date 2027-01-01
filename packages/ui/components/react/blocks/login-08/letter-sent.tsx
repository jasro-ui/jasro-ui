import { Button } from "../../button";
import { Heading, Text } from "../../typography";
import { Mark } from "./mark";

export function LetterSent({ email, onBack }: { email: string; onBack: () => void }) {
  return (
    <>
      <div role="status" className="grid grid-cols-1 justify-items-center gap-1 text-center">
        <Mark path="M1.75 6.5 8 2l6.25 4.5v6a1 1 0 0 1-1 1H2.75a1 1 0 0 1-1-1z M2 6.75l6 4 6-4" />
        <Heading>Check your email</Heading>
        <Text size="sm" muted>
          We sent a link to{" "}
          <span className="inline-block max-w-full font-medium wrap-anywhere text-fg">{email}</span>
          . Open it to sign in.
        </Text>
      </div>
      <Button variant="ghost" size="sm" onClick={onBack} className="justify-self-center">
        Use another email
      </Button>
    </>
  );
}
