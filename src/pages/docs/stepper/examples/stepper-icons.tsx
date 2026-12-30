import { Stepper } from "@jasro/stepper.tsx";
import { CreditCardIcon, ShoppingCartIcon, TruckIcon } from "lucide-react";
import { useState } from "react";

const steps = [
  { title: "Cart", text: "3 products", icon: <ShoppingCartIcon /> },
  { title: "Delivery", text: "Where to bring", icon: <TruckIcon /> },
  { title: "Payment", text: "By card", icon: <CreditCardIcon /> },
];

export default function StepperIcons() {
  const [step, setStep] = useState(1);

  return <Stepper steps={steps} value={step} onValueChange={setStep} className="max-w-xl" />;
}
