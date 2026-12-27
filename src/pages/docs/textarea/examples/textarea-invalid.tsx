import { Textarea } from "@jasro/textarea.tsx";

export default function TextareaInvalid() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Textarea
        aria-invalid
        defaultValue="Hi"
        aria-label="Review"
        aria-describedby="review-error"
      />
      <p id="review-error" className="text-sm text-danger">
        Write at least 20 characters.
      </p>
    </div>
  );
}
