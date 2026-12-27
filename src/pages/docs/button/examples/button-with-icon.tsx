import { Button } from "@jasro/button.tsx";
import { DownloadIcon } from "lucide-react";

export default function ButtonWithIcon() {
  return (
    <Button variant="soft">
      <DownloadIcon />
      Download
    </Button>
  );
}
