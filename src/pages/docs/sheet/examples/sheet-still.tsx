import { Button } from "@jasro/button.tsx";
import { Input } from "@jasro/input.tsx";
import { Label } from "@jasro/label.tsx";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "@jasro/sheet.tsx";

export default function SheetStill() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Edit order</SheetTrigger>
      <SheetContent animated={false}>
        <SheetTitle>Order 1024</SheetTitle>
        <SheetDescription>The courier will see the changes at once.</SheetDescription>
        <Label className="mt-6 grid gap-2">
          Address
          <Input defaultValue="12 Navoi street" />
        </Label>
        <Label className="mt-4 grid gap-2">
          Phone
          <Input type="tel" placeholder="+998" />
        </Label>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
          <SheetClose render={<Button />}>Save</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
