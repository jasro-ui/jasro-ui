import { Button } from "@jasro/button.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@jasro/dialog.tsx";

const rules = [
  "Be kind to other people.",
  "Ask before you share someone else's work.",
  "Keep passwords and personal data out of messages.",
  "Report anything that looks wrong.",
];

export default function DialogLong() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Read the rules</DialogTrigger>
      <DialogContent>
        <DialogTitle>Community rules</DialogTitle>
        <ol className="mt-4 grid gap-6 text-sm">
          {[...rules, ...rules, ...rules].map((rule, index) => (
            <li key={index} className="rounded-(--jasro-radius) border border-line p-5">
              {rule}
            </li>
          ))}
        </ol>
        <DialogFooter>
          <DialogClose render={<Button />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
