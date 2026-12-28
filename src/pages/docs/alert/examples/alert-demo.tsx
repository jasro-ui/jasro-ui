import { Alert } from "@jasro/alert.tsx";
import { InfoIcon } from "lucide-react";

export default function AlertDemo() {
  return (
    <Alert title="The trial ends on Friday" icon={<InfoIcon />} className="max-w-md">
      Choose a plan to keep your projects.
    </Alert>
  );
}
