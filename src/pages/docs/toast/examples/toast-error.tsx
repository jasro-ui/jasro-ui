import { Button } from "@jasro/button.tsx";
import { toast } from "@jasro/toast.tsx";

export default function ToastError() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          type: "error",
          title: "File not uploaded",
          description: "It is larger than 10 MB. Choose a smaller one.",
        })
      }
    >
      Upload
    </Button>
  );
}
