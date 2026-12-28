import { InputOTP } from "@jasro/input-otp.tsx";

export default function InputOtpInvalid() {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <InputOTP
        aria-label="Code"
        aria-invalid
        aria-describedby="otp-error"
        length={4}
        defaultValue="1234"
      />
      <p id="otp-error" className="text-sm text-danger">
        The code is wrong. Try again.
      </p>
    </div>
  );
}
