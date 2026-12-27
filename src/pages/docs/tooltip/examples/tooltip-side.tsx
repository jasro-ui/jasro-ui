import { Button } from "@jasro/button.tsx";
import { Tooltip } from "@jasro/tooltip.tsx";

const sides = ["top", "right", "bottom", "left"] as const;

export default function TooltipSide() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map((side) => (
        <Tooltip key={side} side={side} content={`Opens on the ${side}`}>
          <Button variant="outline">{side}</Button>
        </Tooltip>
      ))}
    </div>
  );
}
