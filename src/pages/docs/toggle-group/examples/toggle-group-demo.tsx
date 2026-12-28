import { Toggle, ToggleGroup } from "@jasro/toggle-group.tsx";
import { TextAlignCenterIcon, TextAlignEndIcon, TextAlignStartIcon } from "lucide-react";

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
      <Toggle value="left" aria-label="Left">
        <TextAlignStartIcon />
      </Toggle>
      <Toggle value="center" aria-label="Center">
        <TextAlignCenterIcon />
      </Toggle>
      <Toggle value="right" aria-label="Right">
        <TextAlignEndIcon />
      </Toggle>
    </ToggleGroup>
  );
}
