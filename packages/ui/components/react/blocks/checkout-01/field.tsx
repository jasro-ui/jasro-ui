import { Input, type InputProps } from "../../input";
import { Label } from "../../label";

export function Field({ label, ...props }: InputProps & { label: string }) {
  return (
    <Label className="grid content-start gap-2">
      {label}
      <Input {...props} />
    </Label>
  );
}
