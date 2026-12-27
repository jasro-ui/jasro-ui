import { Textarea } from "@jasro/textarea.tsx";

export default function TextareaLabel() {
  return (
    <label className="grid w-full max-w-sm gap-2 text-sm font-medium">
      About you
      <Textarea placeholder="What do you do, and what do you like?" />
    </label>
  );
}
