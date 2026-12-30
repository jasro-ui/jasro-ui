import { Stepper } from "@jasro/stepper.tsx";
import { useState } from "react";

const steps = [{ title: "Account" }, { title: "Profile" }, { title: "Done" }];

export default function StepperBack() {
  const [step, setStep] = useState(2);

  return <Stepper steps={steps} value={step} onValueChange={setStep} className="max-w-xl" />;
}
