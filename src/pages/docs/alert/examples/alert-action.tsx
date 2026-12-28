import { Alert } from "@jasro/alert.tsx";
import { Button } from "@jasro/button.tsx";

export default function AlertAction() {
  return (
    <Alert title="A new version is ready" className="max-w-md">
      Your work is saved.
      <div className="mt-3 flex gap-2">
        <Button size="sm">Update</Button>
        <Button size="sm" variant="ghost">
          Later
        </Button>
      </div>
    </Alert>
  );
}
