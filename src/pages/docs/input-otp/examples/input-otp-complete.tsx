import { InputOTP } from "@jasro/input-otp.tsx";
import { Text } from "@jasro/typography.tsx";
import { useState } from "react";

export default function InputOtpComplete() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("Type any 4 digits");

  return (
    <div className="grid justify-items-center gap-3">
      <InputOTP
        aria-label="PIN"
        length={4}
        value={code}
        onValueChange={(next) => {
          setCode(next);
          setStatus("Type any 4 digits");
        }}
        onValueComplete={(next) => setStatus(`Checking ${next}`)}
      />
      <Text size="sm" muted role="status">
        {status}
      </Text>
    </div>
  );
}
