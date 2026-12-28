import { Button } from "@jasro/button.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@jasro/dialog.tsx";
import { Input } from "@jasro/input.tsx";
import { Label } from "@jasro/label.tsx";
import { useState } from "react";

export default function DialogStill() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>Edit profile</DialogTrigger>
      <DialogContent animated={false}>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Your name is visible to everyone in the team.</DialogDescription>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <Label className="mt-5 grid gap-2">
            Name
            <Input name="name" defaultValue="Aziza Karimova" autoComplete="name" />
          </Label>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
