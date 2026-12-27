import { Button } from "@jasro/button.tsx";
import { Textarea } from "@jasro/textarea.tsx";

export default function TextareaWithButton() {
  return (
    <form className="grid w-full max-w-sm gap-3">
      <Textarea placeholder="Your message" aria-label="Message" />
      <Button type="submit" className="justify-self-end">
        Send
      </Button>
    </form>
  );
}
