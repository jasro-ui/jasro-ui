import { InputOTP } from "@jasro/input-otp.tsx";
import { Label } from "@jasro/label.tsx";

export default function InputOtpDemo() {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor="otp-code">Code from the message</Label>
      <InputOTP id="otp-code" split={3} />
    </div>
  );
}
