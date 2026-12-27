import { Button } from "@jasro/button.tsx";
import { toast } from "@jasro/toast.tsx";

export default function ToastAction() {
  function archive() {
    const id = toast.add({
      title: "Project archived",
      actionProps: {
        children: "Undo",
        onClick: () => {
          toast.close(id);
          toast.add({ title: "Project restored" });
        },
      },
    });
  }

  return (
    <Button variant="outline" onClick={archive}>
      Archive
    </Button>
  );
}
