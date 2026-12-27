import { Button } from "@jasro/button.tsx";
import { Input } from "@jasro/input.tsx";

export default function InputWithButton() {
  return (
    <form className="flex w-full max-w-sm gap-2">
      <Input type="email" placeholder="you@example.com" aria-label="Email" />
      <Button type="submit">Subscribe</Button>
    </form>
  );
}
