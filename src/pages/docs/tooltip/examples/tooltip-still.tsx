import { Button } from "@jasro/button.tsx";
import { Tooltip } from "@jasro/tooltip.tsx";
import { PlusIcon } from "lucide-react";

export default function TooltipStill() {
  return (
    <Tooltip content="Add a file" animated={false}>
      <Button variant="outline" iconOnly aria-label="Add a file">
        <PlusIcon />
      </Button>
    </Tooltip>
  );
}
