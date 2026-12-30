import { Stepper } from "@jasro/stepper.tsx";

const steps = [
  { title: "The order is paid", text: "Today, 10:24" },
  { title: "Packing", text: "Usually takes an hour" },
  { title: "On the way" },
  { title: "Delivered" },
];

export default function StepperVertical() {
  return <Stepper vertical steps={steps} value={1} className="max-w-xs" />;
}
