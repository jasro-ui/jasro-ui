import { Button } from "@jasro/button.tsx";
import { toast } from "@jasro/toast.tsx";

export default function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({ title: "Invitation sent", description: "Timur will get an email." })
      }
    >
      Invite Timur
    </Button>
  );
}
