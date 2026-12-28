import { Button } from "@jasro/button.tsx";
import { Tooltip, TooltipGroup } from "@jasro/tooltip.tsx";
import { BoldIcon, ItalicIcon, LinkIcon, UnderlineIcon } from "lucide-react";

export default function TooltipToolbarStill() {
  return (
    <TooltipGroup animated={false}>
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
        <Tooltip content="Insert a link">
          <Button variant="ghost" iconOnly aria-label="Insert a link">
            <LinkIcon />
          </Button>
        </Tooltip>
      </div>
    </TooltipGroup>
  );
}
