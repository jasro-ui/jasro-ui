import { Button } from "@jasro/button.tsx";
import { CopyIcon } from "lucide-react";

export default function ButtonIconOnly() {
  return (
    <Button variant="soft" iconOnly aria-label="Copy">
      <CopyIcon />
    </Button>
  );
}
