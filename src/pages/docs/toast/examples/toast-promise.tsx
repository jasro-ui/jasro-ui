import { Button } from "@jasro/button.tsx";
import { toast } from "@jasro/toast.tsx";

// Stands in for a real request
const publish = () => new Promise<void>((resolve) => setTimeout(resolve, 2000));

export default function ToastPromise() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(publish(), {
          loading: "Publishing…",
          success: "Site published",
          error: "Not published. Check your connection and try again.",
        })
      }
    >
      Publish
    </Button>
  );
}
