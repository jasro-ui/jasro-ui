import { Button } from "@jasro/button.tsx";
import { Separator } from "@jasro/separator.tsx";

export default function SeparatorText() {
  return (
    <div className="grid w-full max-w-xs gap-4">
      <Button>Sign in with email</Button>
      <Separator>or</Separator>
      <Button variant="outline">Sign in with Google</Button>
    </div>
  );
}
