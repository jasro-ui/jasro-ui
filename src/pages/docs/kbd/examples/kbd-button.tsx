import { Button } from "@jasro/button.tsx";
import { Kbd } from "@jasro/kbd.tsx";

export default function KbdButton() {
  return (
    <Button variant="outline">
      Search <Kbd>Ctrl K</Kbd>
    </Button>
  );
}
