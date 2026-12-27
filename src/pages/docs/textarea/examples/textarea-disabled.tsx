import { Textarea } from "@jasro/textarea.tsx";

export default function TextareaDisabled() {
  return (
    <Textarea
      className="max-w-sm"
      disabled
      defaultValue="Comments are closed."
      aria-label="Comment"
    />
  );
}
