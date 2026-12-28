import { Button } from "@jasro/button.tsx";
import { Toaster, toast } from "@jasro/toast.tsx";

export default function ToastStill() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({ title: "Invitation sent", description: "Timur will get an email." })
        }
      >
        Invite Timur
      </Button>
      <Toaster animated={false} />
    </>
  );
}
