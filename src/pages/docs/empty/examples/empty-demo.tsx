import { Button } from "@jasro/button.tsx";
import { Empty } from "@jasro/empty.tsx";
import { FolderIcon } from "lucide-react";

export default function EmptyDemo() {
  return (
    <Empty
      icon={<FolderIcon />}
      title="No projects yet"
      text="Create the first one, or bring your projects from another place."
    >
      <Button>New project</Button>
      <Button variant="outline">Import</Button>
    </Empty>
  );
}
