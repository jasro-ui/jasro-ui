import { Alert } from "@jasro/alert.tsx";
import { CircleAlertIcon } from "lucide-react";

export default function AlertDanger() {
  return (
    <Alert
      variant="danger"
      title="The payment did not go through"
      icon={<CircleAlertIcon />}
      className="max-w-md"
    >
      Check the card number or try another card.
    </Alert>
  );
}
