import { Button } from "@jasro/button.tsx";
import { Stepper } from "@jasro/stepper.tsx";
import { useState } from "react";

const steps = [{ title: "Cart" }, { title: "Delivery" }, { title: "Payment" }];

export default function StepperStill() {
  const [step, setStep] = useState(1);

  return (
    <div className="grid w-full max-w-xl gap-8">
      <Stepper animated={false} steps={steps} value={step} />
      <div className="flex justify-center gap-2">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button disabled={step === steps.length} onClick={() => setStep(step + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
