import { Button } from "@jasro/button.tsx";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@jasro/sheet.tsx";

const sides = ["left", "right", "top", "bottom"] as const;

export default function SheetSide() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>{side}</SheetTrigger>
          <SheetContent side={side}>
            <SheetTitle>Panel on the {side}</SheetTitle>
            <SheetDescription>Press Escape or click outside to close it.</SheetDescription>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
