import { Button } from "@jasro/button.tsx";
import { Input } from "@jasro/input.tsx";
import { Label } from "@jasro/label.tsx";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@jasro/popover.tsx";

export default function PopoverStill() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
      <PopoverContent animated={false}>
        <PopoverTitle>Share the project</PopoverTitle>
        <PopoverDescription>People will get a link by email.</PopoverDescription>
        <Label className="mt-4 grid gap-2">
          Email
          <Input type="email" placeholder="you@example.com" />
        </Label>
        <PopoverClose render={<Button className="mt-4 w-full" />}>Send</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
