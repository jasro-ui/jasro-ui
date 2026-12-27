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

export default function DialogConfirm() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="danger" />}>Delete project</DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogTitle>Delete the project?</DialogTitle>
        <DialogDescription>
          Its 12 files will be deleted too. You cannot undo this.
        </DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Keep</DialogClose>
          <DialogClose render={<Button variant="danger" />}>Delete</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
