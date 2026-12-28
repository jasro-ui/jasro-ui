import { Toggle, ToggleGroup } from "@jasro/toggle-group.tsx";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";

export default function ToggleGroupMultiple() {
  return (
    <ToggleGroup multiple aria-label="Text style" defaultValue={["bold", "italic"]}>
      <Toggle value="bold" aria-label="Bold">
        <BoldIcon />
      </Toggle>
      <Toggle value="italic" aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle value="underline" aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
    </ToggleGroup>
  );
}
