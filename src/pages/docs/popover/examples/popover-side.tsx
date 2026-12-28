import { Button } from "@jasro/button.tsx";
import { Popover, PopoverContent, PopoverTrigger } from "@jasro/popover.tsx";

const sides = ["top", "right", "bottom", "left"] as const;

export default function PopoverSide() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map((side) => (
        <Popover key={side}>
          <PopoverTrigger render={<Button variant="outline" />}>{side}</PopoverTrigger>
          <PopoverContent side={side} className="w-auto">
            This panel is on the {side}.
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
