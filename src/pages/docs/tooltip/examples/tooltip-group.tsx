import { Button } from "@jasro/button.tsx";
import { Tooltip, TooltipProvider } from "@jasro/tooltip.tsx";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";

export default function TooltipGroup() {
  return (
    <TooltipProvider>
      <div className="flex gap-1">
        <Tooltip content="Bold">
          <Button variant="ghost" iconOnly aria-label="Bold">
            <BoldIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Italic">
          <Button variant="ghost" iconOnly aria-label="Italic">
            <ItalicIcon />
          </Button>
        </Tooltip>
        <Tooltip content="Underline">
          <Button variant="ghost" iconOnly aria-label="Underline">
            <UnderlineIcon />
          </Button>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
